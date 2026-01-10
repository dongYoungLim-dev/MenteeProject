import { PATTERNS } from "./validators.js";

export const checkValue = (regTarget, value) => {
  return {
    isRule: PATTERNS[`${regTarget}`].regExp.test(value),
    message: PATTERNS[`${regTarget}`].message,
  };
};
