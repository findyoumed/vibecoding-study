// 필요한 HTML 요소들을 미리 찾아와서 변수에 담아둡니다.
const input = document.getElementById('memo-input'); // 메모 입력창
const container = document.getElementById('memo-container'); // 메모들이 붙을 공간
const addBtn = document.getElementById('add-btn'); // '기록하기' 버튼

// '기록하기' 버튼을 눌렀을 때 실행될 함수(기능)를 만듭니다.
function addMemo() {
    // 1. 입력창에 쓰여있는 글씨를 가져옵니다.
    const text = input.value;
    // 2. 만약 내용이 비어있으면, 함수를 즉시 종료합니다.
    if (text === '') return;

    // 3. createElement: 새로운 HTML 태그(div)를 하나 만듭니다. (아직 화면엔 안 보임)
    const card = document.createElement('div');
    // 4. className: 태그에 class 이름을 붙여줍니다. (CSS로 꾸미기 위해)
    card.className = 'memo-card';
    // 5. innerText: 태그(카드) 안에 입력한 글씨를 넣습니다.
    card.innerText = text;

    // 6. 카드를 클릭했을 때 실행될 함수를 지정합니다.
    card.onclick = function () {
        // remove(): 이 카드를 화면에서 없애는 기능입니다.
        card.remove();
    };

    // 7. appendChild: 완성된 카드를 실제 화면(container)에 '자식'으로 붙입니다.
    container.appendChild(card);
    
    // 8. 다음 입력을 위해 입력창을 깨끗하게 비웁니다.
    input.value = '';
}

// '기록하기' 버튼(addBtn)이 클릭되면(onclick), 위에서 만든 addMemo 함수를 실행하도록 연결합니다.
addBtn.onclick = addMemo;