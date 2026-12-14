import api from "./axios";

export async function signup({ name, email, password, role }) {
  const res = await api.post("/api/auth/signup", { name, email, password, role });
  return res.data;
}

// returns { token, userId, name, role }
export async function login({ email, password }) {
  const res = await api.post("/api/auth/login", { email, password });
  return res.data;
}
