// Simple accessible accordion for questions and answers.
export default function Faq({ items, color }) {
  return (
    <div className="faq" style={color ? { "--ws": color } : undefined}>
      {items.map((f) => (
        <details key={f.q} className="faq-item">
          <summary className="faq-q">
            <span>{f.q}</span>
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <p className="faq-a">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
