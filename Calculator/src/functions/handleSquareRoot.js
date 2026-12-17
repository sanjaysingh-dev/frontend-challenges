export const handleSquareRoot = (value, setValue) => {
  const number = Number(value);

  if (number < 0) {
    setValue("Error");
    return;
  }

  setValue(String(Math.sqrt(number)));
};
