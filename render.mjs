import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

const ORDER = ["-ext.jpg", "-living.jpg", "-kitchen.jpg", "-bed.jpg"];

function getOrderedPhotos(listingId) {
  const folderPath = path.resolve("public", listingId);
  if (!fs.existsSync(folderPath)) {
    throw new Error(
      `Missing folder for listing "${listingId}": public/${listingId}`
    );
  }

  const files = fs
    .readdirSync(folderPath)
    .filter(
      (file) => file.toLowerCase().endsWith(".jpg") && !file.startsWith(".")
    );

  if (files.length === 0) {
    throw new Error(`No .jpg files found inside public/${listingId}`);
  }

  files.sort((a, b) => {
    const lowerA = a.toLowerCase();
    const lowerB = b.toLowerCase();
    const indexA = ORDER.findIndex((suffix) => lowerA.endsWith(suffix));
    const indexB = ORDER.findIndex((suffix) => lowerB.endsWith(suffix));

    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return lowerA.localeCompare(lowerB);
  });

  return files.map((file) => `${listingId}/${file}`);
}

async function run() {
  const listingsPath = path.resolve("public", "listings.json");
  const listings = JSON.parse(fs.readFileSync(listingsPath, "utf8"));
  const outDir = path.resolve("out");
  fs.mkdirSync(outDir, { recursive: true });

  const serveUrl = await bundle({
    entryPoint: path.resolve("src/index.ts"),
    publicDir: path.resolve("public"),
  });

  for (const listing of listings) {
    const photos = getOrderedPhotos(listing.id);
    const compositionId = `Reel-${listing.id}`;

    const composition = await selectComposition({
      serveUrl,
      id: compositionId,
      inputProps: {
        listing,
        photos,
      },
    });

    const outputLocation = path.join(outDir, `${listing.id}.mp4`);
    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      outputLocation,
      inputProps: {
        listing,
        photos,
      },
    });

    console.log(`Rendered ${outputLocation} with photos: ${photos.join(", ")}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
