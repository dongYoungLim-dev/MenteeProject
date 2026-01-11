import { checkValue, theSameValue } from "./utils.js";

const formInput = document.querySelectorAll(".form-input");
const submitBtn = document.querySelector(".submitBtn");
const formWrap = document.querySelector(".form-wrap");
const ruleState = {};

formInput.forEach((item) => {
  ruleState[`${item.name}`] = false;
});

const isBtnDisabled = () => {
  if (!Object.keys(ruleState).every((key) => ruleState[key])) {
    submitBtn.disabled = true;
  } else {
    submitBtn.disabled = false;
  }
};

isBtnDisabled();

const checkHandler = (element) => {
  const rule = element.dataset.rule;
  const value = element.value;
  const name = element.name;
  const messageSpace = element.parentElement.querySelector(".message-txt");

  if (element.dataset.match) {
    const targetValue = document.querySelector(
      `[name=${element.dataset.match}]`
    ).value;
    const isSame = theSameValue(targetValue, value);

    if (!isSame) {
      ruleState[`${name}`] = isSame;
      messageSpace.innerText = "입력하신 값과 일치 하지 않습니다.";
    } else {
      ruleState[`${name}`] = isSame;
      messageSpace.innerText = "";
    }
  } else {
    const result = checkValue(rule, value);

    if (result.isRule) {
      ruleState[`${name}`] = result.isRule;
      messageSpace.innerText = "";
      // return;
    } else {
      ruleState[`${name}`] = result.isRule;
      messageSpace.innerText = result.message;
    }
  }

  isBtnDisabled();
};

formWrap?.addEventListener("change", (e) => {
  if (e.target.matches("[data-rule]")) {
    checkHandler(e.target);
  }
});

submitBtn?.addEventListener("click", () => {
  for (let item of formInput.values()) {
    console.log(`${item.name} = ${item.value}`);
  }
});
