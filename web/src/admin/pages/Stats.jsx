import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { statsConfig } from '../config/resources/stats.js';

export default function Stats() {
  return <ResourceCrudPage config={statsConfig} />;
}
