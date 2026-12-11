'use client';

import { useState } from 'react';
import type { PhotoItem } from '@/lib/photos';

interface ViewerState {
  isOpen: boolean;
  imageUrl: string | null;
  caption: string;
}

export default function PhotoGallery({ photos }: { photos: PhotoItem[] }) {
  const [viewer, setViewer] = useState<ViewerState>({ isOpen: false, imageUrl: null, caption: '' });

  if (photos.length === 0) return <div className="text-center py-16 text-lg text-gray-500">No images found.</div>;

  const openViewer = (image: PhotoItem) => {
    setViewer({ isOpen: true, imageUrl: image.src, caption: image.name });
  };

  const closeViewer = () => {
    setViewer({ isOpen: false, imageUrl: null, caption: '' });
  };

  return (
    <div>
      <div id="photo" className="max-w-screen-2xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center text-[#001b5e] mb-10">Photo Gallery</h1>
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {photos.map((imgData, index) => (
            <button
              key={`${imgData.name}-${index}`}
              type="button"
              onClick={() => openViewer(imgData)}
              className="group mb-4 block w-full overflow-hidden rounded-xl bg-gray-100 text-left shadow-md transition duration-200 hover:shadow-xl"
            >
              <img
                src={imgData.thumb}
                alt={imgData.name || `Gallery image ${index + 1}`}
                loading="lazy"
                className="block w-full h-auto object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        {viewer.isOpen && viewer.imageUrl && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={closeViewer}>
            <div className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
              <button type="button" onClick={closeViewer} className="absolute right-3 top-3 z-10 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-gray-800 shadow hover:bg-white">
                Close
              </button>
              <img src={viewer.imageUrl} alt={viewer.caption} className="max-h-[90vh] w-full object-contain" />
              <div className="bg-white px-4 py-3 text-center text-sm font-medium text-gray-700">{viewer.caption}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}