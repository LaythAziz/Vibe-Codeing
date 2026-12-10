const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const auth = fs.readFileSync(path.join(root, 'academy-auth.js'), 'utf8');
const config = fs.readFileSync(path.join(root, 'supabase-config.js'), 'utf8');

test('academy loads its auth, PWA, and client config modules', () => {
  for (const file of ['supabase-config.js', 'academy-auth.js', 'pwa.js']) {
    assert.ok(html.includes('./' + file), 'missing ' + file);
  }
});

test('academy includes student learning, lab, and AI routes', () => {
  for (const route of ['account', 'vibelab', 'vibeai', 'admin']) {
    assert.ok(html.includes('data-view="' + route + '"'), 'missing route ' + route);
  }
});

test('browser config contains no service-role credential', () => {
  assert.match(config, /sb_publishable_/);
  assert.doesNotMatch(config, /service_role|secret_key|SUPABASE_SERVICE_ROLE_KEY/i);
});

test('quiz grading and account deletion are delegated to protected edge functions', () => {
  assert.ok(auth.includes('functions.invoke("grade-quiz"'));
  assert.ok(auth.includes('functions.invoke("delete-account"'));
  assert.ok(auth.includes('functions.invoke("vibe-ai"'));
});
