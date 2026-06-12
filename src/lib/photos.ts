import type { ImageMetadata } from 'astro';

// Eagerly map every photo in src/assets/photos so content data files can
// reference an image by *filename only* (e.g. "1.jpg"). Keeps editable copy
// free of import paths.
const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}',
  { eager: true },
);

export function getPhoto(file: string): ImageMetadata {
  const entry = images[`/src/assets/photos/${file}`];
  if (!entry) {
    throw new Error(
      `Photo "${file}" not found in src/assets/photos. Available: ${Object.keys(images).join(', ')}`,
    );
  }
  return entry.default;
}
