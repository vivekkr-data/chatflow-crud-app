const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const ejs = require('ejs');

const views = path.join(__dirname, '..', 'views');
const now = new Date('2026-08-02T10:30:00Z');
const chat = { _id: '507f1f77bcf86cd799439011', from: 'You', to: 'Priya Sharma', message: 'Interview demo is ready.', status: 'read', createdAt: now, updatedAt: now };

function render(file, data) {
  return ejs.renderFile(path.join(views, file), data);
}

test('renders the conversation list and active message', async () => {
  const html = await render('chats/index.ejs', { chats: [chat], q: '', activeChat: chat });
  assert.match(html, /ChatFlow/);
  assert.match(html, /Interview demo is ready/);
  assert.match(html, /Edit/);
});

test('renders the create form with accessible fields', async () => {
  const html = await render('chats/new.ejs', { values: {}, errors: {} });
  assert.match(html, /name="chat\[from\]"/);
  assert.match(html, /name="chat\[to\]"/);
  assert.match(html, /name="chat\[message\]"/);
});

test('renders the edit form with existing content', async () => {
  const html = await render('chats/edit.ejs', { chat, errors: {} });
  assert.match(html, /Interview demo is ready/);
  assert.match(html, /_method=PUT/);
});

test('renders a recruiter-friendly error page', async () => {
  const html = await render('error.ejs', { status: 404, message: 'Page not found.' });
  assert.match(html, /This chat wandered off/);
  assert.match(html, /Return to conversations/);
});
