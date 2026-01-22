function loadMockUsers() {
  const saved = localStorage.getItem("mockUsers");
  return saved
    ? JSON.parse(saved)
    : [
        { username: "admin", password: "123", email: "admin@email.com", token: "token_admin" },
        { username: "wilson", password: "123", email: "wilson@email.com", token: "token_wilson" }
      ];
}

function saveMockUsers(data) {
  localStorage.setItem("mockUsers", JSON.stringify(data));
}

let mockUsers = loadMockUsers();

export async function mockLoginService(username, password) {
  const user = mockUsers.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    throw new Error("Credenciais inválidas");
  }

  return { access_token: user.token };
}

export async function mockRegisterService({ username, email, password }) {

  if (mockUsers.some((u) => u.username === username)) {
    throw new Error("Usuário já existe");
  }

  const token = "token_" + username;

  const novoUser = { username, email, password, token };

  mockUsers.push(novoUser);
  saveMockUsers(mockUsers);

  return { access_token: token };
}
