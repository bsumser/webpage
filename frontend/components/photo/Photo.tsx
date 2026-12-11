'use client';

import ImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/image-gallery.css';
import type { PhotoItem } from '@/lib/photos';

interface GalleryImage {
  original: string;
  thumbnail: string;
  originalAlt: string;
  thumbnailAlt: string;
}

export default function Photo({ photos }: { photos: PhotoItem[] }) {
  const images: GalleryImage[] = photos.map((p) => ({
    original: p.src,
    thumbnail: p.thumb,
    originalAlt: p.name,
    thumbnailAlt: p.name,
  }));

  return (
    <div id="photo" className="max-w-[1040px] m-auto md:pl-20 p-4 py-16">
      <h1 className="text-4xl font-bold text-center text-[#001b5e] mb-8">Photo Portfolio</h1>
      {images.length > 0 ? (
        <ImageGallery
          items={images}
          lazyLoad={true}
          showPlayButton={false}
          showFullscreenButton={true}
          useBrowserFullscreen={false}
        />
      ) : (
        <p className="text-center">No photos found in directory.</p>
      )}
    </div>
  );
}