import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { seoConfig } from "@/lib/seo";
import { profile } from "@/lib/profile-data";

export const alt = `${seoConfig.name} - ${seoConfig.jobTitle}`;
export const contentType = "image/png";
export const size = {
  width: 1200,
  height: 630,
};

export default function Image() {
  const profileImageData = readFileSync(
    join(process.cwd(), "public", seoConfig.profileImage),
  ).toString("base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#060606",
          color: "#F2F2F2",
          padding: "48px",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#0C0C0C",
            border: "4px solid #262626",
            boxShadow: "10px 10px 0px #1A1A1A",
            padding: "56px 64px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              width: "620px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                alignSelf: "flex-start",
                background: "#0D2038",
                border: "2px solid #3291FF",
                color: "#3291FF",
                padding: "8px 16px",
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              {seoConfig.jobTitle}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              <div
                style={{
                  fontSize: "72px",
                  fontWeight: 800,
                  lineHeight: 0.98,
                  letterSpacing: "1px",
                  color: "#F2F2F2",
                }}
              >
                {seoConfig.name}
              </div>
              <div
                style={{
                  color: "#9A9A9A",
                  fontSize: "28px",
                  lineHeight: 1.4,
                  fontFamily: "sans-serif",
                }}
              >
                {profile.stackLine}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "6px",
                color: "#525252",
                fontSize: "20px",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              AMIR.DEV
            </div>
          </div>
          <div
            style={{
              width: "312px",
              height: "312px",
              overflow: "hidden",
              border: "4px solid #525252",
              boxShadow: "8px 8px 0px #1A1A1A",
              background: "#121212",
              display: "flex",
            }}
          >
            <img
              src={`data:image/jpeg;base64,${profileImageData}`}
              alt=""
              width="312"
              height="312"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
