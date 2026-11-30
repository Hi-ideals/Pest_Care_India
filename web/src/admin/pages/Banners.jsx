import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { bannersConfig } from '../config/resources/banners.js';

export default function Banners() {
  return <ResourceCrudPage config={bannersConfig} />;
}
