export async function getNotificationsStatus() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ service: "Notificações", status: "online", detail: "Fila de notificações pronta para enviar mensagens." });
    }, 270);
  });
}
