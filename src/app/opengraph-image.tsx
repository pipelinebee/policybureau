import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#F7F5FB",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg
            width="108"
            height="108"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="5" y="4.5" width="4" height="23" rx="2" fill="#5B3CB0" />
            <rect
              x="11.5"
              y="4.5"
              width="7"
              height="4"
              rx="2"
              fill="#5B3CB0"
              opacity="0.5"
            />
            <rect
              x="11.5"
              y="14"
              width="11"
              height="4"
              rx="2"
              fill="#5B3CB0"
              opacity="0.75"
            />
            <rect
              x="11.5"
              y="23.5"
              width="15.5"
              height="4"
              rx="2"
              fill="#5B3CB0"
            />
          </svg>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 600,
              color: "#191320",
              letterSpacing: "-0.02em",
            }}
          >
            The Policy Bureau
          </div>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 30,
            color: "#57506A",
          }}
        >
          Understand what Washington is doing, why it matters.
        </div>
      </div>
    ),
    { ...size }
  );
}
