import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { galleryConfig } from '../config/resources/gallery.js';

export default function Gallery() {
  return <ResourceCrudPage config={galleryConfig} />;
}
