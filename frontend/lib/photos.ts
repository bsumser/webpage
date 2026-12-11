import fs from 'node:fs';
import path from 'node:path';

export interface PhotoItem {
  src: string;
  thumb: string;
  name: string;
}

const EXT = /\.(jpe?g|png|webp|gif)$/i;

// Runs at build time (static export): lists /public/photos and matches thumbnails by filename.
export function getPhotos(): PhotoItem[] {
  const pub = path.join(process.cwd(), 'public');
  const list = (dir: string) => (fs.existsSync(path.join(pub, dir)) ? fs.readdirSync(path.join(pub, dir)).filter((f) => EXT.test(f)) : []);
  const thumbs = new Set(list('thumbnails'));
  return list('photos')
    .sort()
    .map((f) => ({
      src: `/photos/${f}`,
      thumb: thumbs.has(f) ? `/thumbnails/${f}` : `/photos/${f}`,
      name: f.replace(EXT, ''),
    }));
}
