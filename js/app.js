import { checkValue } from "./utils.js";

const form = document.getElementById("sign-up");
const formItem = document.querySelectorAll(".form-item");
const formEmail = document.querySelector("#form-email");
const formNicname = document.querySelector("#form-nicname");
const formPassword = document.querySelector("#form-password");
const formPasswordCheck = document.querySelector("#form-password-check");
const signinEmail = document.querySelector("#logi-id");
const signinPassword = document.querySelector("#logi-password");

let userEmail = "";
let userNicname = "";
let userPassword = "";
let loginId = "";
let loginPassword = "";

const formItemArr = [];
formItem.forEach((item) => formItemArr.push(item));

const formInputArr = formItemArr.map((item) => {
  return item.lastElementChild;
});

const submitBtn = document.querySelector("#submitBtn"); // 회원가입 버튼
const loginBtn = document.querySelector("#loginBtn"); // 로그인 버튼

// 회원 가입 버튼 클릭시 실행 함수
const submitFun = () => {
  userEmail = formEmail.value;
  userNicname = formNicname.value;
  userPassword = formPassword.value;

  console.log("Email :", userEmail);
  console.log("Nicname :", userNicname);
  console.log("Password :", userPassword);
};

// 로그인 버튼 클릭시 실행 함수
const loginFun = (e) => {
  e.preventDefault();
  loginId = signinEmail.value;
  loginPw = signinPassword.value;

  console.log("login id : ", loginId);
  console.log("login pw : ", loginPw);
};

// 각 입력 항목별 정규 표현식
const regEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const regNiname = /^[a-zA-Z0-9_가-힣]{3,15}$/;
const regPassword =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[@$!%^&*?])[a-zA-Z\d@$!%^&*?]{8,}$/;

// 입력 값 유효성 상태값 체크
let checkValues = {
  email: false,
  nicname: false,
  password: false,
  passwordCheck: false,
};

let loginValueCheck = {
  id: false,
  pw: false,
};

/**
 * 회원가입 버튼 활성화 여부 확인
 */
function isBtnDisabled() {
  // if (
  //   checkValues.email &&
  //   checkValues.nicname &&
  //   checkValues.password &&
  //   checkValues.passwordCheck
  // ) {
  //   submitBtn.disabled = false;
  // } else {
  //   submitBtn.disabled = true;
  // }
  if (submitBtn !== null) {
    submitBtn.disabled = Object.keys(checkValues).every(
      (key) => checkValues[key]
    );
  }
}

// 로그인 버튼 활성화 여부
function isLoginBtnDidabled() {
  // if (loginValueCheck.id && loginValueCheck.pw) {
  //   loginBtn.disabled = false;
  // } else {
  //   loginBtn.disabled = true;
  // }
  if (loginBtn !== null) {
    loginBtn.disabled = Object.keys(loginValueCheck).every(
      (key) => loginValueCheck[key]
    );
  }
}

// 지금 이 함수는 유효성이 맞지 않을 경우 실행이 된다.
// 문제는 유효성에 맞는 값을 입력할 경우 error message 를 지워 주어야 한다.
function messagePrint(target) {
  const inputId = target.target.id.slice(5);
  let msg = "";
  // 메시지 출력 여부를 여기서 판단.
  if (
    !checkValues[`${inputId === "password-check" ? "passwordCheck" : inputId}`]
  ) {
    switch (inputId) {
      case "email":
        msg = "email 형식이 다릅니다. 다시 입력해주세요.";
        break;
      case "nicname":
        msg = "닉네임은 3-15자 까지 가능하며 특수 문자는 _ 만 허용 됩니다";
        break;
      case "password":
        msg =
          "소문자, 대문자, 숫자, 특수문자 포함 8자 이상 입력이 필요 합니다.";
        break;
      case "password-check":
        msg = "입력하신 비밀번호와 일치하지 않습니다.";
        break;
      case "id":
        msg = "email 형식이 다릅니다. 다시 입력해주세요.";
        break;
      default:
        console.log("해당 ID는 존재하지 않습니다.");
    }
  }

  target.target.nextElementSibling.innerText = msg;
}
function loginMessagePrint(target) {
  const inputId = target.target.id.slice(5);
  let msg = "";
  // 메시지 출력 여부를 여기서 판단.
  if (!loginValueCheck[`${inputId === "id" ? "id" : "pw"}`]) {
    switch (inputId) {
      case "id":
        msg = "email 형식이 다릅니다. 다시 입력해주세요.";
        break;
      case "password":
        msg =
          "소문자, 대문자, 숫자, 특수문자 포함 8자 이상 입력이 필요 합니다.";
        break;
      default:
        console.log("해당 ID는 존재하지 않습니다.1");
    }
  }

  target.target.nextElementSibling.innerText = msg;
}

/**
 * 전달 받은 target value의 유효성을 정규 표현식으로 체크
 * @param {*} target change Event 객채 전달
 */
function valueCheck(target) {
  const targetId = target.target.id;

  switch (targetId) {
    case "form-email":
      checkValues.email = regEmail.test(target.target.value);
      messagePrint(target);
      break;
    case "form-nicname":
      checkValues.nicname = regNiname.test(target.target.value);
      messagePrint(target);
      break;
    case "form-password":
      checkValues.password = regPassword.test(target.target.value);
      messagePrint(target);
      break;
    case "logi-id":
      console.log("실행1");
      loginValueCheck.id = regEmail.test(target.target.value);
      loginMessagePrint(target);
      break;
    case "logi-password":
      loginValueCheck.pw = regPassword.test(target.target.value);
      loginMessagePrint(target);
      break;
    default:
      console.log("ID 값이 존재하지 않습니다.");
  }
  // 입력한 비밀번호 형식이 맞는지 체크, 이전에 입력한 비밀번호와 일치 하는지 체크
  if (targetId === "form-password-check") {
    if (
      regPassword.test(target.target.value) &&
      target.target.value === formPassword.value
    ) {
      checkValues.passwordCheck = true;
    } else {
      checkValues.passwordCheck = false;
    }
    messagePrint(target);
  }
  isBtnDisabled();
  isLoginBtnDidabled();
}
isBtnDisabled();
isLoginBtnDidabled();

formEmail?.addEventListener("change", valueCheck);
formNicname?.addEventListener("change", valueCheck);
formPassword?.addEventListener("change", valueCheck);
formPasswordCheck?.addEventListener("change", valueCheck);
// signinEmail?.addEventListener("change", valueCheck);
// signinPassword?.addEventListener("change", valueCheck);

signinEmail?.addEventListener("change", (e) => {
  const result = checkValue(e);
  console.log("email", result);
});
signinPassword?.addEventListener("change", (e) => {
  const result = checkValue(e);
  console.log("password", result);
});

submitBtn?.addEventListener("click", submitFun);
loginBtn?.addEventListener("click", loginFun);
