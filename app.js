const form = document.getElementById("sign-up");
const formItem = document.querySelectorAll(".form-item");
const formEmail = document.querySelector("#form-email");
const formNicname = document.querySelector("#form-nicname");
const formPassword = document.querySelector("#form-password");
const formPasswordCheck = document.querySelector("#form-password-check");

let userEmail = "";
let userNicname = "";
let userPassword = "";

const formItemArr = [];
formItem.forEach((item) => formItemArr.push(item));

const formInputArr = formItemArr.map((item) => {
  return item.lastElementChild;
});

const submitBtn = document.querySelector("#submitBtn");

const submitFun = (e) => {
  e.preventDefault();
  userEmail = formEmail.value;
  userNicname = formNicname.value;
  userPassword = formPassword.value;

  console.log("Email :", userEmail);
  console.log("Nicname :", userNicname);
  console.log("Password :", userPassword);
};

const regEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const regNiname = /^[a-zA-Z0-9_가-힣]{3,15}$/;
const regPassword =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[@$!%^&*?])[a-zA-Z\d@$!%^&*?]{8,}/;
function valueCheck(value) {
  //TODO: 정규표현식 Email형식 체크
  //TODO: 정규표현식으로 최소 3글자, 최대 15글자, 허용 특수문자 `_` 체크
  //TODO: 정규표현식으로 비밀번호 소문자, 숫자, 특수문자, 대문자 조합 8자 이상 체크
  //TODO: 비밀번호 일치 체크
}

submitBtn.addEventListener("click", submitFun);
