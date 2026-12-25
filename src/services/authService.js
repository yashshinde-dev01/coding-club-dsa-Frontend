import api from "./api";

export async function registerUser({ username, email, password }) {
  const response = await api.post("/auth/register", {
    username,
    email,
    password,
  });

  return response.data;
}

export async function loginUser({ identifier, password }) {
  const isEmail = identifier.includes("@");

  const response = await api.post("/auth/login", {
    ...(isEmail
      ? { email: identifier }
      : { username: identifier }),
    password,
  });

  return response.data;
}

export async function logoutUser() {
  const response = await api.post("/auth/logout");
  return response.data;
}

export async function getCurrentUser() {
  const response = await api.get("/auth/me");
  return response.data;
}
