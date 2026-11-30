import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { pagesConfig } from '../config/resources/pages.js';

export default function Pages() {
  return <ResourceCrudPage config={pagesConfig} />;
}
