import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Ervin Pepic — Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/** Generates an Open Graph image for the website.
 *
 * @returns {Promise<ImageResponse>} A promise that resolves to an ImageResponse object representing the Open Graph image.
 */
export default async function Image() {
  // Reads your existing cutout profile image directly from public/
  const profileImgBuffer = await readFile(
    join(process.cwd(), "public/static/images/profile/pfp_2027.png")
  );
  const profileImgBase64 = `data:image/png;base64,${profileImgBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0D1117",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Main Bento Card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            height: "100%",
            backgroundColor: "#161B22",
            border: "2px solid #30363D",
            borderRadius: "32px",
            padding: "56px 64px",
            gap: "56px",
          }}
        >
          {/* Left: Portrait Frame */}
          <div
            style={{
              display: "flex",
              width: "260px",
              height: "304px",
              borderRadius: "24px",
              backgroundColor: "#0D1117",
              border: "2px solid #30363D",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            <img
              src={profileImgBase64}
              alt="Ervin Pepic"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
              }}
            />
          </div>

          {/* Right: Typography & Status Badge */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {/* Emerald Status Pill */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                gap: "10px",
                backgroundColor: "rgba(16, 185, 129, 0.12)",
                border: "1.5px solid rgba(16, 185, 129, 0.35)",
                borderRadius: "9999px",
                padding: "8px 20px",
                marginBottom: "22px",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "9999px",
                  backgroundColor: "#34D399",
                }}
              />
              <span
                style={{
                  color: "#34D399",
                  fontSize: "22px",
                  fontWeight: 600,
                }}
              >
                Software Engineer
              </span>
            </div>

            {/* Name */}
            <div
              style={{
                fontSize: "68px",
                fontWeight: 800,
                color: "#E6EDF3",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Ervin Pepic
            </div>

            {/* Subtitle */}
            <div
              style={{
                fontSize: "32px",
                fontWeight: 500,
                color: "#8B949E",
                marginTop: "12px",
              }}
            >
              Web, Mobile & Systems
            </div>

            {/* Domain URL */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "32px",
                fontSize: "24px",
                fontWeight: 600,
                color: "#34D399",
              }}
            >
              <span>ervinpepic.com</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
