export function InfoCard({ title, text, tone = "default" }) {
  return `
    <article class="component ${tone === "highlight" ? "example" : ""}">
      <strong>${title}</strong>
      <p>${text}</p>
    </article>
  `;
}

export function ServiceCard({ title, text }) {
  return `
    <article class="service-card">
      <strong>${title}</strong>
      <p>${text}</p>
    </article>
  `;
}

export function LevelBox({ title, subtitle, className = "" }) {
  return `
    <article class="level-box ${className}">
      <strong>${title}</strong>
      <p>${subtitle}</p>
    </article>
  `;
}
