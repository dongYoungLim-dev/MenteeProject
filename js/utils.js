import { PATTERNS } from "./validators.js";

export const checkValue = (target) => {
  const rule = target.target.dataset.rule;
  return {
    isRule: PATTERNS[`${rule}`].regExp.test(target.currentTarget.value),
    message: PATTERNS[`${rule}`].message,
  };
};
