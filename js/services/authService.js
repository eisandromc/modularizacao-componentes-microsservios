export async function getAuthStatus() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ service: "Autenticação", status: "online", detail: "Usuário autenticado no ambiente de demonstração." });
    }, 180);
  });
}
