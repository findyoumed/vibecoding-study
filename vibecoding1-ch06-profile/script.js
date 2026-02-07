// document.getElementById: HTML 문서에서 특정 ID를 가진 요소를 찾아옵니다.
const interests = document.getElementById('interests');
// document.querySelector: CSS 선택자(.class, tag 등)로 요소를 찾아옵니다.
const title = document.querySelector('.profile-text h2');

// onclick: 사용자가 요소를 '클릭'했을 때 실행될 동작을 정합니다.
document.getElementById('show-btn').onclick = () => {
    // style.display: 요소의 화면 표시 방법을 바꿉니다. ('flex'는 보이게, 'none'은 숨기게)
    interests.style.display = 'flex';
    // innerText: 요소 안에 있는 글자를 바꿉니다.
    title.innerText = '반갑습니다!';
};

document.getElementById('hide-btn').onclick = () => {
    interests.style.display = 'none';
};