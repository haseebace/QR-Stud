import { ImageResponse } from "next/og";

export const SOCIAL_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export function createSocialImage({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#f6f5f1",
        color: "#252a27",
        padding: "72px 80px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <div
          style={{
            width: "72px",
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "22px",
            backgroundColor: "#315a4a",
            color: "#ffffff",
            fontSize: "26px",
            fontWeight: 800,
          }}
        >
          QR
        </div>
        <div style={{ display: "flex", fontSize: "32px", fontWeight: 800 }}>
          QR Stud
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "22px",
          maxWidth: "980px",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#315a4a",
            fontSize: "22px",
            fontWeight: 800,
            letterSpacing: "2px",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "64px",
            lineHeight: 1.08,
            fontWeight: 800,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            color: "#565f58",
            fontSize: "28px",
            lineHeight: 1.35,
          }}
        >
          {description}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#315a4a",
          fontSize: "22px",
          fontWeight: 800,
        }}
      >
        <span>Free · Private · In your browser</span>
        <span>qrstud.com</span>
      </div>
    </div>,
    SOCIAL_IMAGE_SIZE,
  );
}
