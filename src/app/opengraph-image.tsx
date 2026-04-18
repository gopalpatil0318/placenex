import { ImageResponse } from "next/og";

export const alt =
  "Placenex — One Platform for Your Entire Training & Placement Cell";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#080C14",
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(99,102,241,0.45), transparent 55%), radial-gradient(circle at 80% 70%, rgba(14,165,233,0.35), transparent 55%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 22,
            fontWeight: 600,
            color: "#a5b4fc",
            textTransform: "uppercase",
            letterSpacing: 4,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#818cf8",
              display: "flex",
            }}
          />
          <div style={{ display: "flex" }}>Placenex</div>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 80,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
            maxWidth: 1040,
            color: "#ffffff",
          }}
        >
          One Platform for Your Entire Training &amp; Placement Cell
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 30,
            color: "#cbd5e1",
            maxWidth: 960,
          }}
        >
          Job drives. Selections. Offers. Waitlists. Training. NAAC reports —
          all automated.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 22,
            color: "#94a3b8",
          }}
        >
          placenex.in
        </div>
      </div>
    ),
    size,
  );
}
