import { PhotoGallery } from '@/components/photo';
import { getPhotos } from '@/lib/photos';

export default function Page() {
  return <PhotoGallery photos={getPhotos()} />;
}
