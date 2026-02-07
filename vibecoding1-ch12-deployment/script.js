// 필요한 HTML 요소들을 미리 찾아옵니다.
const input = document.getElementById('memo-input');
const container = document.getElementById('memo-container');
const addBtn = document.getElementById('add-btn');

// 1. 메모 카드 1개를 만들어 화면에 붙이는 함수
function createCard(text) {
    const card = document.createElement('div');
    card.className = 'memo-card';
    card.innerText = text;

    // 카드를 클릭하면 화면에서 삭제하고, 변경사항을 다시 저장합니다.
    card.onclick = function () {
        card.remove();
        saveMemos(); // 삭제 후 LocalStorage에도 변경사항을 반영합니다.
    };

    container.appendChild(card);
}

// 2. 현재 화면의 모든 메모를 브라우저의 '작은 금고(LocalStorage)'에 저장하는 함수
function saveMemos() {
    const memos = [];
    // 화면에 있는 모든 'memo-card'를 가져와서, 그 안의 글씨를 memos 배열에 추가합니다.
    document.querySelectorAll('.memo-card').forEach(card => {
        memos.push(card.innerText);
    });
    
    // localStorage에는 문자열만 저장할 수 있으므로, 배열을 통째로 문자열로 변환합니다.
    // JSON.stringify: [ '메모1', '메모2' ]  =>  "[ '메모1', '메모2' ]"
    const memoString = JSON.stringify(memos);
    
    // 'memos'라는 이름(key)으로 변환된 문자열을 LocalStorage에 저장합니다.
    localStorage.setItem('memos', memoString);
}

// 3. 페이지가 열릴 때, LocalStorage에 저장된 메모를 불러와 화면에 그리는 함수
function loadMemos() {
    // LocalStorage에서 'memos'라는 이름(key)으로 저장된 데이터를 가져옵니다.
    const savedMemos = localStorage.getItem('memos');

    // 저장된 데이터가 있으면 (null이 아니면)
    if (savedMemos) {
        // 가져온 문자열을 다시 자바스크립트 배열로 변환합니다.
        // JSON.parse: "[ '메모1', '메모2' ]"  =>  [ '메모1', '메모2' ]
        const memos = JSON.parse(savedMemos);
        // 배열의 각 메모에 대해 createCard 함수를 실행하여 화면에 그려줍니다.
        memos.forEach(text => createCard(text));
    }
}

// 4. '기록하기' 버튼을 눌렀을 때 새 메모를 추가하는 함수
function addMemo() {
    const text = input.value;
    if (text === '') return;

    createCard(text); // 화면에 새 카드 추가
    saveMemos();      // 변경된 내용을 LocalStorage에 저장
    
    input.value = ''; // 입력창 비우기
}

// '기록하기' 버튼을 누르면 addMemo 함수를 실행하도록 연결합니다.
addBtn.onclick = addMemo;
// 페이지가 처음 로드될 때, 저장된 메모를 불러오기 위해 loadMemos 함수를 실행합니다.
loadMemos();