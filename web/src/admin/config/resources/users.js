import { Users } from 'lucide-react';

export const usersConfig = {
  title: 'Users',
  icon: Users,
  tint: 'sky',
  resource: 'users',
  queryKey: 'admin-users',
  hasStatus: false,
  searchPlaceholder: 'Search users...',
  columns: [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'isActive', label: 'Active', render: (row) => (row.isActive ? 'Yes' : 'No') },
  ],
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      required: false,
      help: 'Required for new users. Leave blank to keep the current password when editing.',
    },
    {
      name: 'role',
      label: 'Role',
      type: 'select',
      options: [
        { value: 'SUPER_ADMIN', label: 'Super Admin' },
        { value: 'EDITOR', label: 'Editor' },
        { value: 'SALES', label: 'Sales' },
      ],
      defaultValue: 'EDITOR',
    },
    { name: 'isActive', label: 'Active', type: 'switch', defaultValue: true },
  ],
  transformBeforeSubmit: (values) => {
    if (!values.password) {
      const { password, ...rest } = values;
      return rest;
    }
    return values;
  },
};
