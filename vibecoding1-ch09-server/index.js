// --- 1. 필요한 프로그램(모듈)들을 불러옵니다. ---

// 'express'는 웹 서버를 만들고 관리하는 데 도움을 주는 아주 인기 있는 도구입니다.
const express = require('express'); 
// 'path'는 파일 경로를 쉽게 다룰 수 있게 도와주는 기본 도구입니다.
const path = require('path');

// --- 2. 서버의 기본 설정을 합니다. ---

// express()를 실행해서 우리만의 서버 애플리케이션(app)을 만듭니다.
const app = express(); 

// 서버가 어떤 '문(port)'을 통해 요청을 기다릴지 정합니다. 
// 보통 8080번 문을 많이 사용합니다.
const port = parseInt(process.env.PORT) || process.argv[3] || 8080;

// --- 3. 서버가 할 일들을 미리 정해놓습니다. (미들웨어 설정) ---

// app.use: 서버가 요청을 처리하기 전에 항상 거치는 중간 단계들을 설정합니다.
app.use(express.static(path.join(__dirname, 'public'))) // 'public' 폴더에 있는 파일들(html, css, js)을 손님에게 보여줄 수 있도록 설정합니다.
    .set('views', path.join(__dirname, 'views')) // 화면을 그리는 템플릿 파일들이 'views' 폴더에 있다고 알려줍니다.
    .set('view engine', 'ejs'); // 그 템플릿 파일들은 'ejs'라는 도구를 사용해서 그린다고 설정합니다.

// --- 4. 손님(클라이언트)의 요청에 어떻게 응답할지 결정합니다. (라우팅) ---

// app.get: 손님이 특정 주소('/')로 'GET' 요청을 보냈을 때 무엇을 할지 정합니다.
// GET 요청은 보통 "데이터나 페이지를 주세요" 라는 의미입니다.
app.get('/', (req, res) => { // req: 손님의 '요청'에 대한 정보, res: 우리가 보낼 '응답'에 대한 정보
    // res.render(): 'views' 폴더에 있는 'index.ejs' 파일을 그려서 손님에게 보냅니다.
    res.render('index');
});

// 손님이 '/api' 주소로 'GET' 요청을 보냈을 때 실행됩니다.
app.get('/api', (req, res) => {
    // res.json(): 자바스크립트 데이터(JSON)를 손님에게 보냅니다.
    res.json({ "msg": "Hello world" });
});

// --- 5. 서버를 시작합니다. ---

// app.listen: 위에서 설정한 'port' 번호로 들어오는 요청을 귀 기울여 듣기 시작합니다.
app.listen(port, () => {
    // 서버가 성공적으로 켜지면 터미널에 이 메시지를 출력합니다.
    console.log(`Listening on http://localhost:${port}`);
})