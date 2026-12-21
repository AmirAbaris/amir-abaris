import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { getSiteHost } from "@/lib/seo";

export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_CONTENT_TYPE = "image/png";

const OG_TOKENS = {
  background: "#060606",
  card: "#0c0c0c",
  muted: "#121212",
  foreground: "#f2f2f2",
  primary: "#ededed",
  mutedForeground: "#9a9a9a",
  border: "#262626",
  borderStrong: "#4a4a4a",
  pixelShadow: "#1c1c1c",
  ring: "#52a8ff",
} as const;

type OgFont = {
  name: string;
  data: Buffer;
  style: "normal";
  weight: 400 | 500;
};

let cachedFonts: OgFont[] | null = null;

function loadOgFonts(): OgFont[] {
  if (cachedFonts) return cachedFonts;

  const fontsDir = join(process.cwd(), "app", "fonts");
  cachedFonts = [
    {
      name: "Geist Pixel",
      data: readFileSync(join(fontsDir, "geist-pixel.ttf")),
      style: "normal",
      weight: 400,
    },
    {
      name: "Geist Mono",
      data: readFileSync(join(fontsDir, "geist-mono-regular.woff")),
      style: "normal",
      weight: 400,
    },
    {
      name: "Geist",
      data: readFileSync(join(fontsDir, "geist-regular.woff")),
      style: "normal",
      weight: 400,
    },
  ];
  return cachedFonts;
}

function PixelBrandMark() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "36px",
        height: "36px",
        background: OG_TOKENS.background,
        border: `1.5px solid ${OG_TOKENS.borderStrong}`,
        boxShadow: `3px 3px 0px ${OG_TOKENS.pixelShadow}`,
      }}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="4" y="2" width="4" height="2" fill={OG_TOKENS.primary} />
        <rect x="2" y="4" width="2" height="10" fill={OG_TOKENS.primary} />
        <rect x="8" y="4" width="2" height="10" fill={OG_TOKENS.primary} />
        <rect x="4" y="8" width="4" height="2" fill={OG_TOKENS.primary} />
        <rect x="12" y="12" width="2" height="2" fill={OG_TOKENS.primary} />
      </svg>
    </div>
  );
}

function OgFrame({
  badge,
  footerLeft,
  footerRight,
  children,
}: {
  badge: string;
  footerLeft: ReactNode;
  footerRight: ReactNode;
  children: ReactNode;
}) {
  const host = getSiteHost();

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: "44px",
        backgroundColor: OG_TOKENS.background,
        backgroundImage:
          "radial-gradient(rgba(255, 255, 255, 0.09) 1.5px, transparent 0)",
        backgroundSize: "16px 16px",
        color: OG_TOKENS.foreground,
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: OG_TOKENS.card,
          border: `1.5px solid ${OG_TOKENS.border}`,
          boxShadow: `8px 8px 0px ${OG_TOKENS.pixelShadow}`,
          padding: "38px 44px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "22px",
            borderBottom: `1px dashed ${OG_TOKENS.border}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <PixelBrandMark />
            <span
              style={{
                fontFamily: "Geist Mono",
                fontSize: "17px",
                color: OG_TOKENS.mutedForeground,
              }}
            >
              {host}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "7px 14px",
              backgroundColor: OG_TOKENS.muted,
              border: `1px solid ${OG_TOKENS.border}`,
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                backgroundColor: OG_TOKENS.ring,
              }}
            />
            <span
              style={{
                fontFamily: "Geist Pixel",
                fontSize: "14px",
                letterSpacing: "0.06em",
                color: OG_TOKENS.foreground,
                textTransform: "uppercase",
              }}
            >
              {badge}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            paddingTop: "24px",
            paddingBottom: "24px",
          }}
        >
          {children}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "20px",
            borderTop: `1px dashed ${OG_TOKENS.border}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>{footerLeft}</div>
          <div style={{ display: "flex", alignItems: "center" }}>{footerRight}</div>
        </div>
      </div>
    </div>
  );
}

export function renderPortfolioOgImage({
  name,
  role,
  summary,
  stackItems,
  location,
  handle,
  portraitBase64,
}: {
  name: string;
  role: string;
  summary: string;
  stackItems: string[];
  location: string;
  handle: string;
  portraitBase64: string;
}) {
  return new ImageResponse(
    (
      <OgFrame
        badge={role}
        footerLeft={
          <span
            style={{
              fontFamily: "Geist Mono",
              fontSize: "16px",
              color: OG_TOKENS.mutedForeground,
            }}
          >
            {`${location}  ·  ${handle}`}
          </span>
        }
        footerRight={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "7px 15px",
              backgroundColor: OG_TOKENS.card,
              border: `1.5px solid ${OG_TOKENS.ring}`,
              boxShadow: `3px 3px 0px ${OG_TOKENS.ring}`,
              fontFamily: "Geist Pixel",
              fontSize: "15px",
              letterSpacing: "0.04em",
              color: OG_TOKENS.foreground,
            }}
          >
            <span>Ask my AI -&gt;</span>
          </div>
        }
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "44px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: "18px",
            }}
          >
            <div
              style={{
                fontFamily: "Geist Pixel",
                fontSize: "52px",
                lineHeight: 1.08,
                letterSpacing: "0.02em",
                color: OG_TOKENS.foreground,
              }}
            >
              {name}
            </div>

            <div
              style={{
                fontFamily: "Geist",
                fontSize: "21px",
                lineHeight: 1.45,
                color: OG_TOKENS.mutedForeground,
              }}
            >
              {summary}
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "6px",
              }}
            >
              {stackItems.map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    padding: "6px 12px",
                    backgroundColor: OG_TOKENS.muted,
                    border: `1px solid ${OG_TOKENS.border}`,
                    fontFamily: "Geist Mono",
                    fontSize: "14px",
                    color: OG_TOKENS.primary,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "8px",
              backgroundColor: OG_TOKENS.background,
              border: `1.5px solid ${OG_TOKENS.borderStrong}`,
              boxShadow: `6px 6px 0px ${OG_TOKENS.pixelShadow}`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`data:image/jpeg;base64,${portraitBase64}`}
              alt=""
              width="232"
              height="232"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </OgFrame>
    ),
    {
      ...OG_SIZE,
      fonts: loadOgFonts(),
    },
  );
}

export function renderDesignNoteOgImage({
  title,
  subtitle,
  summary,
  category,
  date,
  slug,
  authorName,
}: {
  title: string;
  subtitle: string;
  summary: string;
  category: string;
  date: string;
  slug: string;
  authorName: string;
}) {
  return new ImageResponse(
    (
      <OgFrame
        badge={`Design note / ${category}`}
        footerLeft={
          <span
            style={{
              fontFamily: "Geist Pixel",
              fontSize: "16px",
              letterSpacing: "0.02em",
              color: OG_TOKENS.foreground,
            }}
          >
            {authorName}
          </span>
        }
        footerRight={
          <span
            style={{
              fontFamily: "Geist Mono",
              fontSize: "15px",
              color: OG_TOKENS.mutedForeground,
            }}
          >
            {`${date}  ·  /notes/${slug}`}
          </span>
        }
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            width: "100%",
          }}
        >
          <div
            style={{
              fontFamily: "Geist Pixel",
              fontSize: "52px",
              lineHeight: 1.1,
              letterSpacing: "0.02em",
              color: OG_TOKENS.foreground,
            }}
          >
            {title}
          </div>

          <div
            style={{
              fontFamily: "Geist Mono",
              fontSize: "20px",
              lineHeight: 1.4,
              color: OG_TOKENS.primary,
            }}
          >
            {subtitle}
          </div>

          <div
            style={{
              fontFamily: "Geist",
              fontSize: "20px",
              lineHeight: 1.48,
              color: OG_TOKENS.mutedForeground,
              maxWidth: "960px",
            }}
          >
            {summary}
          </div>
        </div>
      </OgFrame>
    ),
    {
      ...OG_SIZE,
      fonts: loadOgFonts(),
    },
  );
}
