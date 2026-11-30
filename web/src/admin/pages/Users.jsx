import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { usersConfig } from '../config/resources/users.js';

export default function Users() {
  return <ResourceCrudPage config={usersConfig} />;
}
