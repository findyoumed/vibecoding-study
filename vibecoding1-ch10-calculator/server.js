// 필요한 express, path 도구를 불러옵니다.
const express = require('express');
const path = require('path');

// express 서버를 생성합니다.
const app = express();
const port = 8080;

// 'public' 폴더 안의 파일들(index.html, style.css, script.js)을
// 웹사이트의 루트 경로('/')에서 접근할 수 있도록 해줍니다.
app.use(express.static(path.join(__dirname, 'public')));

// 8080 포트에서 서버를 실행합니다.
app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});