// 계산기 화면(input 창) 요소를 찾아옵니다.
const display = document.getElementById('display');

// 버튼을 누르면 화면에 해당 값을 추가하는 함수
function appendValue(val) {
    display.value += val;
}

// 화면을 깨끗하게 지우는 함수
function clearDisplay() {
    display.value = '';
}

// '=' 버튼을 눌렀을 때 계산을 실행하는 함수
function calculate() {
    // try { ... } catch { ... }: 코드를 실행하다가 에러가 발생했을 때,
    // 프로그램이 멈추지 않고 에러를 처리할 수 있게 해주는 문법입니다.
    try {
        // 성공적으로 실행할 코드:
        // new Function: 문자열로 된 수식(예: "2+3*5")을 실제로 계산해서 결과(17)를 돌려줍니다.
        // 사용자가 입력한 문자열을 코드로 실행하는 것이므로, 주의해서 사용해야 합니다.
        display.value = new Function('return ' + display.value)();
    } catch {
        // try 블록에서 에러가 발생하면 실행될 코드:
        // 예: '2++3' 처럼 잘못된 수식을 입력했을 때 'Error'라고 표시합니다.
        display.value = 'Error';
    }
}