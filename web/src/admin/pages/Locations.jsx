import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { locationsConfig } from '../config/resources/locations.js';

export default function Locations() {
  return <ResourceCrudPage config={locationsConfig} />;
}
