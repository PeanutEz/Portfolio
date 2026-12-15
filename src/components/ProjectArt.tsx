const arts = [
  {
    glyph: "门",
    meaning: "gate",
    code: "@Get('hello')\nhello() {\n  return { hello: 'world' };\n}",
  },
  {
    glyph: "查",
    meaning: "to look into",
    code: "EXPLAIN ANALYZE\nSELECT * FROM orders\nWHERE status = 'open';",
  },
  {
    glyph: "存",
    meaning: "to keep",
    code: "GET user:42\n→ hit, skip the database\n→ miss, read, then SET",
  },
];

export default function ProjectArt({ index }: { index: number }) {
  const art = arts[index % arts.length];
  return (
    <div className="project-art" aria-hidden="true">
      <span className="project-art-glyph" lang="zh">
        {art.glyph}
      </span>
      <pre className="project-art-code">{art.code}</pre>
      <span className="project-art-meaning">
        <span lang="zh">{art.glyph}</span> · {art.meaning}
      </span>
    </div>
  );
}
