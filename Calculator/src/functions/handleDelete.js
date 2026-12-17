export const handleDelete = (setValue) => {
  setValue((prev) => prev.slice(0, -1));
};
