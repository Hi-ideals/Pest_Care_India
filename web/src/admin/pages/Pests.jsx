import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { pestsConfig } from '../config/resources/pests.js';

export default function Pests() {
  return <ResourceCrudPage config={pestsConfig} />;
}
