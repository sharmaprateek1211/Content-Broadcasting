export const getStatus = (start, end) => {
  const now = new Date();

  if (now < new Date(start)) return "Scheduled";
  if (now > new Date(end)) return "Expired";
  return "Active";
};