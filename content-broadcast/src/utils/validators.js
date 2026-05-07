export const validateFile = (file) => {
  const types = ["image/jpeg", "image/png", "image/gif"];
  if (!types.includes(file.type)) return "Invalid file type";

  if (file.size > 10 * 1024 * 1024)
    return "Max 10MB allowed";

  return null;
};