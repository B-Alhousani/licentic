// Slowly drifting colored light behind the glass panels (styles in styles/glass.css)
export default function LiquidBackground() {
  return (
    <div className="liquid-bg" aria-hidden="true">
      <span className="orb orb-1" />
      <span className="orb orb-2" />
      <span className="orb orb-3" />
      <span className="orb orb-4" />
      <span className="orb orb-5" />
      <span className="liquid-grain" />
    </div>
  );
}
