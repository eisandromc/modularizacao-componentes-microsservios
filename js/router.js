export function getRoute() {
  const hash = window.location.hash || '#/';
  return hash.replace('#', '');
}
