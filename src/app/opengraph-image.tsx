import { ImageResponse } from "next/og";

export const alt =
  "Luke — Backend Developer. I build the parts of software you never see.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#f3ebdc",
        color: "#211c18",
        padding: "90px",
        fontFamily: "serif",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 22,
          letterSpacing: 2,
          color: "#a3291c",
          marginBottom: 38,
        }}
      >
        Backend developer
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 130,
          fontWeight: 600,
          letterSpacing: -4,
        }}
      >
        Luke
      </div>
      <div style={{ fontSize: 36, color: "#5d5248", marginTop: 28 }}>
        I build the parts of software you never see.
      </div>
      <div
        style={{
          width: 64,
          height: 64,
          background: "#a3291c",
          marginTop: 45,
          borderRadius: 4,
          transform: "rotate(-4deg)",
        }}
      />
    </div>,
    size,
  );
}
