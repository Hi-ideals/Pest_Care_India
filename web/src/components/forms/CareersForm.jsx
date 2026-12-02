import { useRef, useState } from 'react';
import { useCreateApplication } from '../../hooks/useCareers.js';

const initialState = {
  name: '',
  email: '',
  phone: '',
  position: '',
  experience: '',
  message: '',
};

export function CareersForm() {
  const [form, setForm] = useState(initialState);
  const [resumeError, setResumeError] = useState('');
  const fileRef = useRef(null);
  const mutation = useCreateApplication();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (file && file.type !== 'application/pdf') {
      setResumeError('Resume must be a PDF file.');
      e.target.value = '';
      return;
    }
    setResumeError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (fileRef.current?.files?.[0]) {
      formData.append('resume', fileRef.current.files[0]);
    }

    mutation.mutate(formData, {
      onSuccess: () => {
        setForm(initialState);
        if (fileRef.current) fileRef.current.value = '';
      },
    });
  }

  if (mutation.isSuccess) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center text-green-800">
        <p className="text-lg font-semibold">Thank you for applying!</p>
        <p className="mt-1 text-sm">Our team will review your application and get back to you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">Full Name *</label>
          <input
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">Phone Number *</label>
          <input
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">Email *</label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">Position Applying For *</label>
          <input
            name="position"
            required
            placeholder="e.g. Pest Control Technician"
            value={form.position}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-semibold text-slate-700">Years of Experience</label>
        <input
          name="experience"
          placeholder="e.g. 2 years"
          value={form.experience}
          onChange={handleChange}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-semibold text-slate-700">Tell Us About Yourself</label>
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-semibold text-slate-700">Resume (PDF, optional)</label>
        <input
          ref={fileRef}
          type="file"
          name="resume"
          accept="application/pdf"
          onChange={handleFileChange}
          className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-brand-blue-light file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-brand-blue focus:border-brand-blue focus:outline-none"
        />
        {resumeError && <p className="mt-1 text-xs text-red-600">{resumeError}</p>}
      </div>

      {mutation.isError && <p className="text-sm text-red-600">{mutation.error.message}</p>}

      <button type="submit" disabled={mutation.isPending} className="btn-primary w-full sm:w-auto">
        {mutation.isPending ? 'Submitting...' : 'Submit Application'}
      </button>
    </form>
  );
}
