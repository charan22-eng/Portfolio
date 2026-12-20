// Open the local address only after this server returns the portfolio.
const http = require('node:http');
const {spawn} = require('node:child_process');
const server = require('./server.cjs');
server.once('error', error => {
  if (error.code === 'EADDRINUSE') server.listen(0, '127.0.0.1');
  else { console.error(error.message); process.exitCode = 1; }
});
server.once('listening', () => {
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  function fail() {
    console.error('Local preview unavailable. Opening the standalone portfolio.');
    process.exitCode = 1;
    server.close();
  }
  const req = http.get(url, response => {
    let page = '';
    response.setEncoding('utf8');
    response.on('data', chunk => { page += chunk; });
    response.on('end', () => {
      if (response.statusCode !== 200 || !page.includes('Sri Charan Resmai')) return fail();
      console.log('Portfolio ready at ' + url + '   Keep this window open. Press Ctrl+C to stop.');
      spawn('explorer.exe', [url], {stdio:'ignore'}).once('error', fail);
    });
  });
  req.setTimeout(4000, () => req.destroy());
  req.once('error', fail);
});
