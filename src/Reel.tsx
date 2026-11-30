import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface Listing {
  id: string;
  title: string;
  area: string;
  price: string;
  bedrooms: string;
  size: string;
  phone: string;
}

export interface ReelProps {
  listing: Listing;
  photos: string[];
}

const PhotoSlide: React.FC<{ src: string; durationInFrames: number }> = ({
  src,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [1.02, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0b0f17" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(11,15,23,0.15) 0%, rgba(11,15,23,0.35) 55%, rgba(11,15,23,0.88) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const Reel: React.FC<ReelProps> = ({ listing, photos }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const slideFrames = 90;
  const endCardStart = 360;
  const activePhotos =
    photos.length > 0 ? photos : [`${listing.id}/${listing.id}-ext.jpg`];

  const badgeY = interpolate(frame, [10, 30], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgeOpacity = interpolate(frame, [10, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const endOpacity = interpolate(
    frame,
    [endCardStart, endCardStart + 15],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#ffffff",
      }}
    >
      <Audio src={staticFile("music.mp3")} volume={0.35} />

      {activePhotos.map((photoPath, index) => {
        const startFrame = index * slideFrames;
        if (startFrame >= durationInFrames) return null;
        return (
          <Sequence
            key={photoPath}
            from={startFrame}
            durationInFrames={Math.min(
              slideFrames,
              durationInFrames - startFrame
            )}
          >
            <PhotoSlide
              src={photoPath}
              durationInFrames={Math.min(
                slideFrames,
                durationInFrames - startFrame
              )}
            />
          </Sequence>
        );
      })}

      <div
        style={{
          position: "absolute",
          top: 72,
          left: 48,
          right: 48,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: badgeOpacity,
          transform: `translateY(${badgeY}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.85)",
            padding: "14px 26px",
            borderRadius: 999,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 0.5,
          }}
        >
          {listing.area}
        </div>
        <div
          style={{
            backgroundColor: "#f59e0b",
            color: "#0b0f17",
            padding: "14px 28px",
            borderRadius: 999,
            fontSize: 32,
            fontWeight: 800,
          }}
        >
          {listing.price}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 48,
          right: 48,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          borderRadius: 28,
          padding: 36,
          opacity: badgeOpacity,
          transform: `translateY(${badgeY}px)`,
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.2 }}>
          {listing.title}
        </div>
        <div
          style={{
            marginTop: 18,
            display: "flex",
            gap: 24,
            fontSize: 28,
            color: "#e2e8f0",
            fontWeight: 600,
          }}
        >
          <span>{listing.bedrooms}</span>
          <span>•</span>
          <span>{listing.size}</span>
        </div>
      </div>

      {frame >= endCardStart && (
        <AbsoluteFill
          style={{
            backgroundColor: "rgba(11, 15, 23, 0.95)",
            justifyContent: "center",
            alignItems: "center",
            padding: 64,
            textAlign: "center",
            opacity: endOpacity,
          }}
        >
          <div style={{ fontSize: 32, color: "#94a3b8", fontWeight: 600 }}>
            {listing.title} • {listing.area}
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 56,
              fontWeight: 800,
              color: "#f59e0b",
            }}
          >
            {listing.price}
          </div>
          <div
            style={{
              marginTop: 44,
              backgroundColor: "#ffffff",
              color: "#0b0f17",
              padding: "26px 44px",
              borderRadius: 24,
              fontSize: 38,
              fontWeight: 800,
            }}
          >
            Call / WhatsApp: {listing.phone}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export default Reel;
