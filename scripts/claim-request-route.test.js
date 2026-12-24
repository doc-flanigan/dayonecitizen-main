// Tests for src/app/api/claim-request/route.ts (the /fact-check intake form).
// Run with: node --test scripts/claim-request-route.test.js
//
// The network is always faked, so no test can post to a real Discord channel.
// Tests named "KNOWN BUG" record what the route does today, not what it should
// do. When the route is fixed they will fail; change them to the behavior
// described in the comment above each one.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');
const ts = require('typescript');
const { NextRequest } = require('next/server');

const ROUTE_PATH = path.join(__dirname, '../src/app/api/claim-request/route.ts');
const CLAIM_WEBHOOK = 'https://claim-webhook.invalid/hook';
const CLICK_WEBHOOK = 'https://click-webhook.invalid/hook';

// Node cannot resolve the route's extensionless `next/server` import by itself,
// so compile the file with the repo's own TypeScript.
const routeJs = ts.transpileModule(fs.readFileSync(ROUTE_PATH, 'utf8'), {
  fileName: ROUTE_PATH,
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

// Each call returns a new copy of the route with an empty rate-limit memory.
function loadPost() {
  const mod = new Module(ROUTE_PATH, module);
  mod.filename = ROUTE_PATH;
  mod.paths = module.paths;
  mod._compile(routeJs, ROUTE_PATH);
  return mod.exports.POST;
}

function setEnv(name, value) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}

// Fakes fetch, console.error and both webhook settings, then restores them.
function setup(t, options = {}) {
  const env = {
    CLAIM_REQUEST_WEBHOOK_URL: CLAIM_WEBHOOK,
    DISCORD_CLICK_WEBHOOK_URL: undefined,
    ...options.env,
  };
  for (const [name, value] of Object.entries(env)) {
    const original = process.env[name];
    setEnv(name, value);
    t.after(() => setEnv(name, original));
  }

  const respond = options.respond || (async () => new Response(null, { status: 204 }));
  const fetchMock = t.mock.method(globalThis, 'fetch', respond);
  const errorMock = t.mock.method(console, 'error', () => {});
  const POST = loadPost();

  return {
    fetchMock,
    errorMock,
    sendRaw: (body, headers = {}) =>
      POST(
        new NextRequest('https://dayonecitizen.com/api/claim-request', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...headers },
          body,
        })
      ),
    send(body, headers) {
      return this.sendRaw(JSON.stringify(body), headers);
    },
  };
}

async function assertReply(res, status, ok) {
  assert.equal(res.status, status);
  assert.deepEqual(await res.json(), { ok });
}

const sentPayload = (fetchMock, index = 0) =>
  JSON.parse(fetchMock.mock.calls[index].arguments[1].body);

// --- Valid submissions ---

test('valid claim posts the full Discord payload', async (t) => {
  const route = setup(t);
  await assertReply(await route.send({ claim: 'The Aurora has one seat.', website: '' }), 200, true);

  assert.equal(route.fetchMock.mock.callCount(), 1);
  const [url, init] = route.fetchMock.mock.calls[0].arguments;
  assert.equal(url, CLAIM_WEBHOOK);
  assert.equal(init.method, 'POST');
  assert.deepEqual(init.headers, { 'Content-Type': 'application/json' });
  assert.deepEqual(JSON.parse(init.body), {
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: '📥 Fact-check request (dayonecitizen.com/fact-check)',
        description: 'The Aurora has one seat.',
        color: 0xf0c040,
        footer: {
          text: 'Verify with sc-fact-check, then upsert.mjs add + npm run sync-claims + deploy',
        },
      },
    ],
  });
  assert.equal(route.errorMock.mock.callCount(), 0);
});

test('trims the claim and collapses inner whitespace', async (t) => {
  const route = setup(t);
  await assertReply(await route.send({ claim: '  Pyro \t has\r\n\n six   planets  ' }), 200, true);
  assert.equal(sentPayload(route.fetchMock).embeds[0].description, 'Pyro has six planets');
});

test('mention text is passed through with every ping disabled', async (t) => {
  const route = setup(t);
  await assertReply(await route.send({ claim: '@everyone is this true? <@&123>' }), 200, true);
  const payload = sentPayload(route.fetchMock);
  assert.deepEqual(payload.allowed_mentions, { parse: [] });
  assert.equal(payload.embeds[0].description, '@everyone is this true? <@&123>');
  assert.equal('content' in payload, false);
});

test('accepts a claim of exactly 300 characters without cutting it', async (t) => {
  const route = setup(t);
  const claim = 'a'.repeat(300);
  await assertReply(await route.send({ claim }), 200, true);
  assert.equal(sentPayload(route.fetchMock).embeds[0].description, claim);
});

// --- Bad request bodies ---

for (const [label, body] of [
  ['malformed JSON', '{"claim": '],
  ['plain text', 'not json'],
  ['an empty body', ''],
]) {
  test(`rejects ${label} with 400`, async (t) => {
    const route = setup(t);
    await assertReply(await route.sendRaw(body), 400, false);
    assert.equal(route.fetchMock.mock.callCount(), 0);
  });
}

for (const body of [42, true, 'a string', [], ['a claim']]) {
  test(`rejects non-object JSON ${JSON.stringify(body)} with 400`, async (t) => {
    const route = setup(t);
    await assertReply(await route.send(body), 400, false);
    assert.equal(route.fetchMock.mock.callCount(), 0);
  });
}

// `null` is valid JSON, so it passes the try/catch and then cannot be
// destructured. Expected after a fix: 400 { ok: false }, like other bad bodies.
test('a JSON null body returns 400', async (t) => {
  const route = setup(t);
  await assertReply(await route.sendRaw('null'), 400, false);
  assert.equal(route.fetchMock.mock.callCount(), 0);
});

// --- Claim validation ---

for (const [label, body] of [
  ['missing', {}],
  ['empty', { claim: '' }],
  ['whitespace-only', { claim: ' \t\r\n ' }],
  ['null', { claim: null }],
  ['number', { claim: 123 }],
  ['boolean', { claim: true }],
  ['array', { claim: ['a claim'] }],
  ['object', { claim: { text: 'a claim' } }],
  ['301-character', { claim: 'a'.repeat(301) }],
]) {
  test(`rejects a ${label} claim with 400`, async (t) => {
    const route = setup(t);
    await assertReply(await route.send(body), 400, false);
    assert.equal(route.fetchMock.mock.callCount(), 0);
  });
}

// The limit applies to the raw text, before trimming. The site's own form trims
// first, so only direct callers of the route see this.
test('counts surrounding whitespace toward the 300-character limit', async (t) => {
  const route = setup(t);
  await assertReply(await route.send({ claim: `${'a'.repeat(300)} ` }), 400, false);
  assert.equal(route.fetchMock.mock.callCount(), 0);
});

// --- Honeypot ---

for (const [label, body] of [
  ['with a valid claim', { claim: 'A claim', website: 'https://spam.invalid' }],
  ['with no claim', { website: 'x' }],
  ['containing only a space', { claim: 'A claim', website: ' ' }],
]) {
  test(`filled honeypot ${label} reports success without posting`, async (t) => {
    const route = setup(t);
    await assertReply(await route.send(body), 200, true);
    assert.equal(route.fetchMock.mock.callCount(), 0);
  });
}

// --- Rate limiting ---

test('allows five requests per IP and silently drops the sixth', async (t) => {
  const route = setup(t);
  const headers = { 'x-forwarded-for': '203.0.113.1' };
  for (let i = 1; i <= 5; i++) {
    await assertReply(await route.send({ claim: `Claim ${i}` }, headers), 200, true);
    assert.equal(route.fetchMock.mock.callCount(), i);
  }
  await assertReply(await route.send({ claim: 'Claim 6' }, headers), 200, true);
  assert.equal(route.fetchMock.mock.callCount(), 5);
});

test('identifies the visitor by the first, trimmed x-forwarded-for address', async (t) => {
  const route = setup(t);
  for (let i = 1; i <= 5; i++) {
    await route.send({ claim: 'A claim' }, { 'x-forwarded-for': ` 203.0.113.1 , 10.0.0.${i}` });
  }
  assert.equal(route.fetchMock.mock.callCount(), 5);

  // Same visitor through another proxy: dropped.
  await assertReply(
    await route.send({ claim: 'A claim' }, { 'x-forwarded-for': '203.0.113.1' }), 200, true);
  assert.equal(route.fetchMock.mock.callCount(), 5);

  // Different visitor through a proxy already seen: allowed.
  await assertReply(
    await route.send({ claim: 'A claim' }, { 'x-forwarded-for': '203.0.113.2, 10.0.0.1' }), 200, true);
  assert.equal(route.fetchMock.mock.callCount(), 6);
});

test('requests without a usable x-forwarded-for share one allowance', async (t) => {
  const route = setup(t);
  for (let i = 0; i < 5; i++) await route.send({ claim: 'A claim' });
  await assertReply(await route.send({ claim: 'A claim' }, { 'x-forwarded-for': '' }), 200, true);
  assert.equal(route.fetchMock.mock.callCount(), 5);
});

test('the allowance returns once ten minutes have passed', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.UTC(2026, 0, 1) });
  const route = setup(t);
  for (let i = 0; i < 5; i++) await route.send({ claim: 'A claim' });

  t.mock.timers.tick(10 * 60 * 1000 - 1);
  await route.send({ claim: 'A claim' });
  assert.equal(route.fetchMock.mock.callCount(), 5);

  t.mock.timers.tick(1);
  await route.send({ claim: 'A claim' });
  assert.equal(route.fetchMock.mock.callCount(), 6);
});

test('rejected and honeypot requests do not use up the allowance', async (t) => {
  const route = setup(t);
  for (let i = 0; i < 6; i++) {
    await route.send({ claim: '' });
    await route.send({ claim: 'A claim', website: 'spam' });
  }
  await assertReply(await route.send({ claim: 'A claim' }), 200, true);
  assert.equal(route.fetchMock.mock.callCount(), 1);
});

// --- Webhook settings ---

for (const [label, claimUrl, clickUrl, expected] of [
  ['prefers CLAIM_REQUEST_WEBHOOK_URL when both are set', CLAIM_WEBHOOK, CLICK_WEBHOOK, CLAIM_WEBHOOK],
  ['falls back to DISCORD_CLICK_WEBHOOK_URL when the claim one is unset', undefined, CLICK_WEBHOOK, CLICK_WEBHOOK],
  ['falls back to DISCORD_CLICK_WEBHOOK_URL when the claim one is empty', '', CLICK_WEBHOOK, CLICK_WEBHOOK],
]) {
  test(label, async (t) => {
    const route = setup(t, {
      env: { CLAIM_REQUEST_WEBHOOK_URL: claimUrl, DISCORD_CLICK_WEBHOOK_URL: clickUrl },
    });
    await assertReply(await route.send({ claim: 'A claim' }), 200, true);
    assert.equal(route.fetchMock.mock.callCount(), 1);
    assert.equal(route.fetchMock.mock.calls[0].arguments[0], expected);
  });
}

test('returns 500 and logs when no webhook is configured', async (t) => {
  const route = setup(t, { env: { CLAIM_REQUEST_WEBHOOK_URL: undefined } });
  await assertReply(await route.send({ claim: 'A claim' }), 500, false);
  assert.equal(route.fetchMock.mock.callCount(), 0);
  assert.deepEqual(route.errorMock.mock.calls[0].arguments, [
    '[claim-request] no webhook configured',
  ]);
});

// --- Webhook failures ---

test('returns 502 and logs when the webhook cannot be reached', async (t) => {
  const failure = new TypeError('fetch failed');
  const route = setup(t, { respond: async () => { throw failure; } });
  await assertReply(await route.send({ claim: 'A claim' }), 502, false);
  assert.equal(route.fetchMock.mock.callCount(), 1);
  assert.deepEqual(route.errorMock.mock.calls[0].arguments, [
    '[claim-request] webhook error:',
    failure,
  ]);
});

// fetch() only throws on network errors, and the route never checks res.ok. A
// deleted webhook (404) or Discord rate limit (429) loses the claim while the
// visitor is told it was sent. Expected after a fix: 502 { ok: false } and a log.
for (const status of [400, 404, 429, 500]) {
  test(`webhook HTTP ${status} is reported as a failure`, async (t) => {
    const route = setup(t, { respond: async () => new Response(null, { status }) });
    await assertReply(await route.send({ claim: 'A claim' }), 502, false);
    assert.equal(route.fetchMock.mock.callCount(), 1);
    assert.equal(route.errorMock.mock.callCount(), 1);
  });
}

// The allowance is spent before delivery is attempted. After five failures the
// sixth try is dropped but reported as sent. Expected after a fix: failed
// deliveries do not count, so the sixth try reaches the webhook.
test('failed deliveries do not use up the allowance, so the sixth try is sent', async (t) => {
  let calls = 0;
  const route = setup(t, {
    respond: async () => {
      calls++;
      if (calls <= 5) throw new TypeError('fetch failed');
      return new Response(null, { status: 204 });
    },
  });
  for (let i = 0; i < 5; i++) {
    await assertReply(await route.send({ claim: 'A claim' }), 502, false);
  }
  await assertReply(await route.send({ claim: 'A claim' }), 200, true);
  assert.equal(route.fetchMock.mock.callCount(), 6);
});

test('failed webhook HTTP responses do not use up the allowance', async (t) => {
  let calls = 0;
  const route = setup(t, {
    respond: async () => new Response(null, { status: ++calls <= 5 ? 500 : 204 }),
  });
  for (let i = 0; i < 5; i++) {
    await assertReply(await route.send({ claim: 'A claim' }), 502, false);
  }
  await assertReply(await route.send({ claim: 'A claim' }), 200, true);
  assert.equal(route.fetchMock.mock.callCount(), 6);
});

test('successful deliveries still use up the allowance', async (t) => {
  const route = setup(t);
  for (let i = 0; i < 5; i++) {
    await assertReply(await route.send({ claim: 'A claim' }), 200, true);
  }
  await assertReply(await route.send({ claim: 'A claim' }), 200, true);
  assert.equal(route.fetchMock.mock.callCount(), 5);
});
