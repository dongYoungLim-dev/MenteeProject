import { PATTERNS } from "./validators.js";

export const checkValue = (regTarget, value) => {
  return {
    isRule: PATTERNS[`${regTarget}`].regExp.test(value),
    message: PATTERNS[`${regTarget}`].message,
  };
};

// 값의 동일함을 체크하는 함수, 두개의 값을 받아 두 값을 비교하여 값이 일치하는지 체크
export const theSameValue = (targetValue, checkValue) => {
  if (targetValue === checkValue) {
    return true;
  } else {
    return false;
  }
};
