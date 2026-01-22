const API_URL = "http://127.0.0.1:8000";

export async function loginUser(username, password) {
  const response = await fetch(`${API_URL}/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Credenciais inválidas");
  }

  const data = await response.json();
  localStorage.setItem("token", data.access_token);
  return data;
}

export async function registerUser({ username, email, password }) {
  const response = await fetch(`${API_URL}/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });

  if (!response.ok) {
    let data = {};
    try {
      data = await response.json();
    } catch {}
    throw new Error(data.detail || "Erro ao registrar usuário");
  }

  const data = await response.json();
  localStorage.setItem("token", data.access_token);
  return data;
}
