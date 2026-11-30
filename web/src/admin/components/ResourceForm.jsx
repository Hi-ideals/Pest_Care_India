import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../lib/adminApi.js';
import { Input, Textarea, Select, Label } from '../../components/ui/Input.jsx';
import { Switch } from '../../components/ui/Switch.jsx';
import { MediaPicker } from './MediaPicker.jsx';

function RelationSelect({ field, value, onChange }) {
  const { data } = useQuery({
    queryKey: ['admin-relation', field.relation.resource],
    queryFn: () => adminApi.get(`/api/admin/${field.relation.resource}`, { pageSize: 200 }),
  });

  return (
    <Select value={value || ''} onChange={(e) => onChange(e.target.value || null)}>
      <option value="">{field.placeholder || 'None'}</option>
      {data?.items?.map((item) => (
        <option key={item.id} value={item.id}>
          {item[field.relation.labelKey || 'name']}
        </option>
      ))}
    </Select>
  );
}

export function ResourceForm({ fields, values, onChange, mode }) {
  function setField(name, value) {
    onChange({ ...values, [name]: value });
  }

  const visibleFields = fields.filter((field) => !field.showOn || field.showOn.includes(mode));

  return (
    <div className="space-y-4">
      {visibleFields.map((field) => {
        if (field.type === 'section') {
          return (
            <h4 key={field.name} className="!mt-6 border-t border-slate-100 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
              {field.label}
            </h4>
          );
        }

        const value = values[field.name];

        return (
          <div key={field.name}>
            {field.type !== 'switch' && <Label htmlFor={field.name}>{field.label}{field.required && ' *'}</Label>}

            {(field.type === 'text' || field.type === 'password' || field.type === 'email') && (
              <Input
                id={field.name}
                type={field.type === 'text' ? 'text' : field.type}
                required={field.required}
                value={value || ''}
                placeholder={field.placeholder}
                onChange={(e) => setField(field.name, e.target.value)}
              />
            )}

            {field.type === 'number' && (
              <Input
                id={field.name}
                type="number"
                value={value ?? ''}
                onChange={(e) => setField(field.name, e.target.value === '' ? undefined : Number(e.target.value))}
              />
            )}

            {field.type === 'textarea' && (
              <Textarea
                id={field.name}
                rows={field.rows || 4}
                value={value || ''}
                placeholder={field.placeholder}
                onChange={(e) => setField(field.name, e.target.value)}
              />
            )}

            {field.type === 'tags' && (
              <Input
                id={field.name}
                value={(value || []).join(', ')}
                placeholder="Comma-separated"
                onChange={(e) =>
                  setField(
                    field.name,
                    e.target.value
                      .split(',')
                      .map((v) => v.trim())
                      .filter(Boolean)
                  )
                }
              />
            )}

            {field.type === 'select' && (
              <Select id={field.name} value={value || ''} onChange={(e) => setField(field.name, e.target.value)}>
                {field.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Select>
            )}

            {field.type === 'relation' && (
              <RelationSelect field={field} value={value} onChange={(v) => setField(field.name, v)} />
            )}

            {field.type === 'image' && (
              <MediaPicker label="" value={value} onChange={(v) => setField(field.name, v)} />
            )}

            {field.type === 'switch' && (
              <div className="flex items-center justify-between rounded-md border border-slate-200 px-3 py-2">
                <Label htmlFor={field.name} className="mb-0">
                  {field.label}
                </Label>
                <Switch id={field.name} checked={Boolean(value)} onCheckedChange={(v) => setField(field.name, v)} />
              </div>
            )}

            {field.help && <p className="mt-1 text-xs text-slate-400">{field.help}</p>}
          </div>
        );
      })}
    </div>
  );
}
