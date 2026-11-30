import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { testimonialsConfig } from '../config/resources/testimonials.js';

export default function Testimonials() {
  return <ResourceCrudPage config={testimonialsConfig} />;
}
