const everyday = ["TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker"];

export default function ToolboxRibbon() {
  return (
    <div className="stack-ribbon shell">
      <p>
        <span className="ribbon-label">What I use most days:</span>{" "}
        {everyday.join(" · ")}
      </p>
    </div>
  );
}
