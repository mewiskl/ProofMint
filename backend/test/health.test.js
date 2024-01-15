import assert from 'assert';
import http from 'http';
import '../src/index.js';

function get(path) {
  return new Promise((resolve, reject) => {
    http.get({ host: 'localhost', port: process.env.PORT || 4000, path }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

(async () => {
  const res = await get('/health');
  const body = JSON.parse(res.body);
  assert.equal(res.status, 200);
  assert.equal(body.ok, true);
  console.log('health test passed');
  process.exit(0);
})();
