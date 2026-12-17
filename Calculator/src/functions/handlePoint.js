export const handlePoint = (value, setValue) => {
  if (!value.includes(".")) {
    setValue((prev) => prev + ".");
  }
};
