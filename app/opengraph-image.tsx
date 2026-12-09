import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ABD EL GHAFOUR — Personal Fitness Coach";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080808",
          color: "#F2F0EB",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "Georgia, Times New Roman, serif",
        }}
      >
        {/* subtle frame */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            border: "1px solid rgba(181, 138, 85, 0.25)",
            display: "flex",
          }}
        />
        {/* corner accents */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            width: 56,
            height: 56,
            borderTop: "2px solid #B58A55",
            borderLeft: "2px solid #B58A55",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 28,
            right: 28,
            width: 56,
            height: 56,
            borderBottom: "2px solid #B58A55",
            borderRight: "2px solid #B58A55",
            display: "flex",
          }}
        />

        {/* top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                fontSize: 34,
                letterSpacing: 6,
                color: "#F2F0EB",
                display: "flex",
              }}
            >
              AG
            </div>
            <div
              style={{
                width: 28,
                height: 1,
                backgroundColor: "#B58A55",
                display: "flex",
              }}
            />
            <div
              style={{
                fontSize: 14,
                letterSpacing: 6,
                color: "#92918D",
                fontFamily: "Arial, Helvetica, sans-serif",
                display: "flex",
              }}
            >
              PERSONAL FITNESS COACH
            </div>
          </div>
          <div
            style={{
              fontSize: 13,
              letterSpacing: 5,
              color: "#92918D",
              fontFamily: "Arial, Helvetica, sans-serif",
              display: "flex",
            }}
          >
            KENITRA, MOROCCO
          </div>
        </div>

        {/* center */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            paddingLeft: 8,
          }}
        >
          <div
            style={{
              fontSize: 132,
              lineHeight: 0.86,
              letterSpacing: -2,
              color: "#F2F0EB",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span style={{ display: "flex" }}>ABD EL</span>
            <span style={{ display: "flex" }}>GHAFOUR</span>
          </div>
        </div>

        {/* bottom */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: 18,
              letterSpacing: 8,
              color: "#B58A55",
              fontFamily: "Arial, Helvetica, sans-serif",
              display: "flex",
            }}
          >
            FORGED BY DISCIPLINE. DEFINED BY PERFORMANCE.
          </div>
          <div
            style={{
              fontSize: 13,
              letterSpacing: 5,
              color: "#92918D",
              fontFamily: "Arial, Helvetica, sans-serif",
              display: "flex",
            }}
          >
            @COACH.ABD_EL_GHAFOUR
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
