export const login = async (email, password) => {
  const users = [
    { email: "teacher@gmail.com", password: "123456", role: "teacher" },
    { email: "principal@gmail.com", password: "123456", role: "principal" },
  ];

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  await new Promise((res) => setTimeout(res, 500));

  if (!user) throw new Error("Invalid credentials");

  return { token: "fake-token", role: user.role };
};