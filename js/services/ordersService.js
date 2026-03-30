export async function getOrdersSummary() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ service: "Pedidos", status: "online", detail: "3 pedidos simulados encontrados na aplicação." });
    }, 210);
  });
}
