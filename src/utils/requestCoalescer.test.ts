import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequestCoalescer } from './requestCoalescer';

test('coalesce deduplicates concurrent identical requests into one call', async () => {
  const coalescer = createRequestCoalescer(60_000);
  let calls = 0;

  const fetcher = async () => {
    calls += 1;
    await new Promise((r) => setTimeout(r, 15));
    return { ok: true, count: calls };
  };

  const [a, b, c] = await Promise.all([
    coalescer.coalesce('repo:revio', fetcher),
    coalescer.coalesce('repo:revio', fetcher),
    coalescer.coalesce('repo:revio', fetcher),
  ]);

  assert.equal(calls, 1);
  assert.deepEqual(a, { ok: true, count: 1 });
  assert.deepEqual(b, a);
  assert.deepEqual(c, a);
});

test('coalesce returns cached result within TTL and refetches after expiry', async () => {
  const coalescer = createRequestCoalescer(25);
  let calls = 0;

  const fetcher = async () => {
    calls += 1;
    return `res-${calls}`;
  };

  const first = await coalescer.coalesce('key:ttl', fetcher);
  const second = await coalescer.coalesce('key:ttl', fetcher);
  assert.equal(calls, 1);
  assert.equal(first, 'res-1');
  assert.equal(second, 'res-1');

  await new Promise((r) => setTimeout(r, 35));
  const third = await coalescer.coalesce('key:ttl', fetcher);
  assert.equal(calls, 2);
  assert.equal(third, 'res-2');
});

test('coalesce does not cache rejected promises or results rejected by shouldCache', async () => {
  const coalescer = createRequestCoalescer(60_000);
  let failCalls = 0;

  await assert.rejects(
    coalescer.coalesce('key:err', async () => {
      failCalls += 1;
      throw new Error('network error');
    })
  );

  const recovered = await coalescer.coalesce('key:err', async () => {
    failCalls += 1;
    return 'ok';
  });

  assert.equal(failCalls, 2);
  assert.equal(recovered, 'ok');

  let conditionalCalls = 0;
  const r1 = await coalescer.coalesce(
    'key:cond',
    async () => {
      conditionalCalls += 1;
      return { ok: false };
    },
    { shouldCache: (val) => val.ok }
  );
  const r2 = await coalescer.coalesce(
    'key:cond',
    async () => {
      conditionalCalls += 1;
      return { ok: true };
    },
    { shouldCache: (val) => val.ok }
  );
  assert.equal(r1.ok, false);
  assert.equal(r2.ok, true);
  assert.equal(conditionalCalls, 2);
});

test('forceRefresh bypasses cached result and updates cache while deduping parallel refreshes', async () => {
  const coalescer = createRequestCoalescer(60_000);
  let calls = 0;

  await coalescer.coalesce('key:refresh', async () => {
    calls += 1;
    return 'v1';
  });

  const [r1, r2] = await Promise.all([
    coalescer.coalesce(
      'key:refresh',
      async () => {
        calls += 1;
        await new Promise((r) => setTimeout(r, 10));
        return 'v2';
      },
      { forceRefresh: true }
    ),
    coalescer.coalesce(
      'key:refresh',
      async () => {
        calls += 1;
        await new Promise((r) => setTimeout(r, 10));
        return 'v2';
      },
      { forceRefresh: true }
    ),
  ]);

  assert.equal(calls, 2);
  assert.equal(r1, 'v2');
  assert.equal(r2, 'v2');

  const cachedAfterRefresh = await coalescer.coalesce('key:refresh', async () => {
    calls += 1;
    return 'v3';
  });
  assert.equal(calls, 2);
  assert.equal(cachedAfterRefresh, 'v2');
});
