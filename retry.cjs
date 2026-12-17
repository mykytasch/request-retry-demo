const assert = require('node:assert/strict');

function createStore() {
  const requests = new Map();
  const profiles = new Map();

  return function update(key, user, name) {
    if (![key, user, name].every(value => typeof value === 'string' && value.trim())) {
      return { status: 400 };
    }
    const identity = JSON.stringify([user, key]);
    const previous = requests.get(identity);
    if (previous) {
      return previous.name === name ? { ...previous } : { status: 409 };
    }
    const version = (profiles.get(user)?.version ?? 0) + 1;
    const result = { status: 200, name, version };
    requests.set(identity, result);
    profiles.set(user, result);
    return { ...result };
  };
}

if (require.main === module) {
  const update = createStore();
  assert.deepEqual(update('a', 'user1', 'Ada'), { status: 200, name: 'Ada', version: 1 });
  assert.equal(update('a', 'user1', 'Ada').version, 1);
  assert.equal(update('a', 'user1', 'Lin').status, 409);
  assert.equal(update('b', 'user1', '').status, 400);
  assert.equal(update('c', 'user1', 'Lin').version, 2);
  assert.equal(update('a', 'user2', 'Lin').version, 1);
  assert.equal(update('a', 'user1', 'Ada').version, 1);
  console.log('All seven assertions passed.');
}

module.exports = createStore;
