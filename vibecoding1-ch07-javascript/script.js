// function: 여러 줄의 코드를 하나로 묶어둔 '명령어 세트'입니다.
function showInterests() {
    document.getElementById('interests').style.display = 'flex';
    document.querySelector('.profile-text h2').textContent = '반갑습니다!';
}

function hideInterests() {
    document.getElementById('interests').style.display = 'none';
}

// addEventListener: '귀'를 기울이고 있다가, 특정 사건(click)이 생기면 함수를 실행합니다.
document.getElementById('alertButton').addEventListener('click', function() {
    // alert: 브라우저 상단에 알림창을 띄웁니다.
    alert('안녕하세요!');
});
