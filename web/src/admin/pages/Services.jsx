import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { servicesConfig } from '../config/resources/services.js';

export default function Services() {
  return <ResourceCrudPage config={servicesConfig} />;
}
