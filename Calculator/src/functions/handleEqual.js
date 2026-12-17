export const handleEquals = (
  firstOperand,
  value,
  operator,
  setValue,
  setFirstOperand,
  setOperator,
) => {
  const first = Number(firstOperand);
  const second = Number(value);

  let result;

  switch (operator) {
    case "+":
      result = first + second;
      break;

    case "-":
      result = first - second;
      break;

    case "*":
      result = first * second;
      break;

    case "/":
      result = second === 0 ? "Error" : first / second;
      break;

    case "**":
      result = first ** second;
      break;

    default:
      return;
  }

  setValue(String(result));
  setFirstOperand("");
  setOperator("");
};
