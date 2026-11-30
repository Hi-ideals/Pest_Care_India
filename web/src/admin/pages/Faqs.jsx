import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { faqsConfig } from '../config/resources/faqs.js';

export default function Faqs() {
  return <ResourceCrudPage config={faqsConfig} />;
}
