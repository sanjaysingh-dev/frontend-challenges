export const handleOperator = (
  value,
  setValue,
  setFirstOperand,
  setOperator,
  op,
) => {
  setFirstOperand(value);
  setOperator(op);
  setValue("");
};
