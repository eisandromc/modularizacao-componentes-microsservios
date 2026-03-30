export async function getPaymentsStatus() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ service: "Pagamentos", status: "online", detail: "Gateway de pagamento em modo de teste." });
    }, 240);
  });
}
