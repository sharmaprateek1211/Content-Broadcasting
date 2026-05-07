import { contents } from "./content.service";

export const approveContent = (id) => {
  contents.forEach(c => {
    if (c.id === id) c.status = "Approved";
  });
};

export const rejectContent = (id, reason) => {
  contents.forEach(c => {
    if (c.id === id) {
      c.status = "Rejected";
      c.reason = reason;
    }
  });
};