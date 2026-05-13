const http = require('http');
const fs = require('fs');

const loginData = JSON.stringify({ email: 'test3@test.com', password: 'password' });
const loginReq = http.request({
  hostname: 'localhost', port: 5000, path: '/api/auth/login', method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Content-Length': loginData.length }
}, (res) => {
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => {
    const parsed = JSON.parse(body);
    const token = parsed.token;
    console.log('Login status:', res.statusCode);
    if (!token) { console.log('Login response:', body); return; }

    const filePath = './uploads/1778661623301-DINNEWRESUME.pdf';
    const fileContent = fs.readFileSync(filePath);
    const boundary = 'abc123boundary';
    const CRLF = '\r\n';
    const pre = Buffer.from(
      '--' + boundary + CRLF +
      'Content-Disposition: form-data; name="resume"; filename="resume.pdf"' + CRLF +
      'Content-Type: application/pdf' + CRLF + CRLF
    );
    const post = Buffer.from(CRLF + '--' + boundary + '--' + CRLF);
    const bodyBuf = Buffer.concat([pre, fileContent, post]);

    const uploadReq = http.request({
      hostname: 'localhost', port: 5000, path: '/api/user/upload-resume', method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data; boundary=' + boundary,
        'Content-Length': bodyBuf.length,
        'Authorization': 'Bearer ' + token
      }
    }, (res2) => {
      let resp = '';
      res2.on('data', d => resp += d);
      res2.on('end', () => console.log('Upload status:', res2.statusCode, 'Body:', resp));
    });
    uploadReq.write(bodyBuf);
    uploadReq.end();
  });
});
loginReq.write(loginData);
loginReq.end();
