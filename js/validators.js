export const PATTERNS = {
  email: {
    regExp: /^[a-zA-z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    message: "이메일 형식이 아닙니다. 다시 입력해주세요",
  },
  nicname: {
    regExp: /^[a-zA-Z0-9_가-힣]{3,15}$/,
    message: '3-15자 내외, 특수문자는 "_"만 허용 됩니다.',
  },
  password: {
    regExp:
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[!@#$%^&*()?])[a-zA-Z\d!@#$%^&*()]{8,13}$/,
    message:
      "비밀번호는 소문자, 대문자, 숫자, 특수문자 포함 8자 이상 13자 미만 입니다.",
  },
};
