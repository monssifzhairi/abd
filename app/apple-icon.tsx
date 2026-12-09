import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#080808",
          color: "#F2F0EB",
          fontSize: 72,
          fontFamily: "Georgia, Times New Roman, serif",
          letterSpacing: 6,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            right: 12,
            bottom: 12,
            border: "1px solid rgba(181,138,85,0.4)",
            display: "flex",
          }}
        />
        AG
      </div>
    ),
    { ...size }
  );
}
