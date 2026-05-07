let contents = [];

export const uploadContent = async (data) => {
  contents.push({
    ...data,
    id: Date.now(),
    status: "Pending"
  });
};

export const getContents = async () => contents;