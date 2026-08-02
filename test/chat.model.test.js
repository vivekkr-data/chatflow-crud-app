const test = require('node:test');
const assert = require('node:assert/strict');
const Chat = require('../models/chat');

test('accepts a valid chat and applies the default status', () => {
  const chat = new Chat({ from: 'You', to: 'Priya', message: 'Hello!' });
  assert.equal(chat.validateSync(), undefined);
  assert.equal(chat.status, 'read');
});

test('requires sender, recipient and message', () => {
  const errors = new Chat({}).validateSync().errors;
  assert.ok(errors.from);
  assert.ok(errors.to);
  assert.ok(errors.message);
});

test('rejects messages longer than 1000 characters', () => {
  const chat = new Chat({ from: 'You', to: 'Priya', message: 'x'.repeat(1001) });
  assert.match(chat.validateSync().errors.message.message, /under 1000/i);
});

test('trims names and message content', () => {
  const chat = new Chat({ from: '  You  ', to: '  Priya  ', message: '  Hello  ' });
  assert.equal(chat.from, 'You');
  assert.equal(chat.to, 'Priya');
  assert.equal(chat.message, 'Hello');
});
