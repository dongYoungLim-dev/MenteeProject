import { checkValue } from "./utils.js";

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

  const result = checkValue(rule, value);

  if (result.isRule) {
    ruleState[`${name}`] = result.isRule;
    element.parentElement.querySelector(".message-txt").innerText = "";
    // return;
  } else {
    ruleState[`${name}`] = result.isRule;
    element.parentElement.querySelector(".message-txt").innerText =
      result.message;
  }
  isBtnDisabled();
};

// signinEmail?.addEventListener("change", checkHandler);

formWrap?.addEventListener("change", (e) => {
  if (e.target.matches("[data-rule]")) {
    checkHandler(e.target);
  }
});
