import React from "react";
import { Composition } from "remotion";
import { Reel, Listing } from "./Reel";
import listings from "../public/listings.json";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {(listings as Listing[]).map((listing) => (
        <Composition
          key={listing.id}
          id={`Reel-${listing.id}`}
          component={Reel}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            listing,
            photos: [],
          }}
        />
      ))}
    </>
  );
};
