import { ImageResponse } from "next/og";

export const alt = "Enjoye Programming — Learn. Build. Earn.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundImage: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="44" height="44" viewBox="0 0 32 32" fill="none">
              <path
                d="M10.5 10 5.5 16l5 6M21.5 10l5 6-5 6"
                stroke="white"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13.6 11.9c0-.8.9-1.3 1.6-.9l5.6 4.1c.6.4.6 1.3 0 1.8l-5.6 4.1c-.7.5-1.6 0-1.6-.9v-8.2Z"
                fill="white"
              />
            </svg>
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>Enjoye Programming</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1 }}>
            Learn. Build. <span style={{ color: "#a5b4fc", marginLeft: 22 }}>Earn.</span>
          </div>
          <div style={{ marginTop: 18, fontSize: 28, color: "#a1a1aa" }}>
            App development tutorials, documentation & monetization guides
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Flutter", "Firebase", "AI", "Digital Marketing", "Monetization"].map((topic) => (
            <div
              key={topic}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid #27272a",
                fontSize: 22,
                color: "#d4d4d8",
              }}
            >
              {topic}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
