import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CircleAlert, CircleCheck, Upload, X, Loader2, Phone, Mail } from 'lucide-react';
import { business, formConfigured } from '../config/business';
import { visibleServices } from '../lib/visible';
import { cx } from './ui';

type Values = {
  name: string; phone: string; email: string; suburb: string; service: string;
  propertyType: string; contactMethod: string; description: string;
};
type Errors = Partial<Record<keyof Values | 'photos', string>>;
type Status = 'idle' | 'sending' | 'success' | 'error' | 'not-configured';

const empty: Values = { name: '', phone: '', email: '', suburb: '', service: '', propertyType: '', contactMethod: 'Phone', description: '' };
const AU_PHONE = /^(?:\+?61|0)[2-478]\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ACCEPT = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!AU_PHONE.test(v.phone.replace(/[\s()-]/g, ''))) e.phone = 'Please enter a valid Australian phone number, e.g. 0400 000 000.';
  if (!EMAIL.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.suburb.trim().length < 2) e.suburb = 'Please tell us your suburb.';
  if (!v.service) e.service = 'Please choose the type of service.';
  if (!v.propertyType) e.propertyType = 'Please choose residential or commercial.';
  if (v.description.trim().length < 10) e.description = 'Please describe the job in a sentence or two.';
  return e;
}

export default function QuoteForm({ compact }: { compact?: boolean }) {
  const [params] = useSearchParams();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [serverMsg, setServerMsg] = useState('');
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Prefill from links such as /contact?service=Lighting%20Installation&suburb=Preston
  useEffect(() => {
    const service = params.get('service');
    const suburb = params.get('suburb');
    setValues((v) => ({
      ...v,
      service: service && visibleServices().some((s) => s.title === service) ? service : v.service,
      suburb: suburb ?? v.suburb,
    }));
  }, [params]);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const max = business.form.maxFiles;
    const incoming = Array.from(list);
    const bad = incoming.find((f) => !ACCEPT.includes(f.type) || f.size > business.form.maxFileMB * 1024 * 1024);
    if (bad) setErrors((er) => ({ ...er, photos: `Photos must be JPG, PNG, WEBP or HEIC and under ${business.form.maxFileMB} MB each.` }));
    else setErrors((er) => ({ ...er, photos: undefined }));
    const ok = incoming.filter((f) => ACCEPT.includes(f.type) && f.size <= business.form.maxFileMB * 1024 * 1024);
    setFiles((cur) => [...cur, ...ok].slice(0, max));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Spam protection: honeypot field + minimum time on page.
    const honeypot = (form.elements.namedItem('company_website') as HTMLInputElement | null)?.value;
    if (honeypot || Date.now() - startedAt.current < 3000) {
      setStatus('error');
      setServerMsg('Your request could not be sent. Please call or email us instead.');
      return;
    }
    if (!formConfigured) {
      setStatus('not-configured');
      statusRef.current?.focus();
      return;
    }
    setStatus('sending');
    try {
      const fd = new FormData();
      Object.entries(values).forEach(([k, v]) => fd.append(k, v));
      Object.entries(business.form.extraFields).forEach(([k, v]) => fd.append(k, v));
      fd.append('_subject', `Quote request — ${values.service} — ${values.suburb}`);
      files.forEach((f) => fd.append('photos', f, f.name));
      const res = await fetch(business.form.endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      setStatus('success');
      setValues(empty);
      setFiles([]);
      form.reset();
    } catch {
      setStatus('error');
      setServerMsg('Something went wrong sending your request. Please try again, or call or email us directly.');
    } finally {
      statusRef.current?.focus();
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
        <CircleAlert className="h-4 w-4 shrink-0" aria-hidden /> {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Values) => ({ id: `f-${k}`, name: k, 'aria-invalid': Boolean(errors[k]) || undefined, 'aria-describedby': errors[k] ? `${k}-err` : undefined });
  const lbl = 'mb-1.5 block text-sm font-semibold text-ink';

  if (status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-lg bg-white p-8 text-center shadow-card ring-1 ring-ink/5 sm:p-12">
        <CircleCheck className="mx-auto h-14 w-14 text-green-600" aria-hidden />
        <h3 className="mt-5 font-display text-2xl font-bold text-ink">Thanks — your quote request has been sent.</h3>
        <p className="mt-3 text-steel-600">We’ll be in touch using your preferred contact method. If it’s urgent, call us on <a className="font-semibold text-ink underline" href={`tel:${business.phone.href}`}>{business.phone.display}</a>.</p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 font-semibold text-ink underline underline-offset-4">Send another request</button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={cx('rounded-lg bg-white shadow-lift ring-1 ring-ink/5', compact ? 'p-6' : 'p-6 sm:p-10')} aria-labelledby="quote-form-title">
      <h2 id="quote-form-title" className="font-display text-2xl font-bold text-ink">Request your free quote</h2>
      <p className="mt-1 text-sm text-steel-500">Fields marked * are required.</p>

      {!formConfigured && (
        <div className="mt-5 flex gap-3 rounded-md border border-volt bg-volt-soft p-4 text-sm text-ink" role="note">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p><strong>Online form not connected yet.</strong> Requests can’t be sent until a form endpoint is added in <code>src/config/business.ts</code>. In the meantime, please call {business.phone.display} or email {business.email}.</p>
        </div>
      )}

      <div ref={statusRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {status === 'not-configured' && (
          <div className="mt-5 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-900" role="alert">
            <p className="font-semibold">Your request has not been sent — the online form isn’t connected yet.</p>
            <p className="mt-2">Please contact us directly:</p>
            <p className="mt-2 flex flex-wrap gap-4">
              <a className="inline-flex items-center gap-1.5 font-semibold underline" href={`tel:${business.phone.href}`}><Phone className="h-4 w-4" /> {business.phone.display}</a>
              <a className="inline-flex items-center gap-1.5 font-semibold underline" href={`mailto:${business.email}?subject=${encodeURIComponent('Quote request')}&body=${encodeURIComponent(`Name: ${values.name}\nPhone: ${values.phone}\nSuburb: ${values.suburb}\nService: ${values.service}\nProperty: ${values.propertyType}\n\n${values.description}`)}`}><Mail className="h-4 w-4" /> Email your details</a>
            </p>
          </div>
        )}
        {status === 'error' && (
          <div className="mt-5 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-900" role="alert">{serverMsg}</div>
        )}
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={lbl}>Full name *</label>
          <input {...a11y('name')} value={values.name} onChange={set('name')} autoComplete="name" className={cx('field', errors.name && 'field-error')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="f-phone" className={lbl}>Phone number *</label>
          <input {...a11y('phone')} type="tel" inputMode="tel" value={values.phone} onChange={set('phone')} autoComplete="tel" placeholder="04xx xxx xxx" className={cx('field', errors.phone && 'field-error')} />
          {err('phone')}
        </div>
        <div>
          <label htmlFor="f-email" className={lbl}>Email address *</label>
          <input {...a11y('email')} type="email" inputMode="email" value={values.email} onChange={set('email')} autoComplete="email" className={cx('field', errors.email && 'field-error')} />
          {err('email')}
        </div>
        <div>
          <label htmlFor="f-suburb" className={lbl}>Suburb *</label>
          <input {...a11y('suburb')} value={values.suburb} onChange={set('suburb')} autoComplete="address-level2" className={cx('field', errors.suburb && 'field-error')} />
          {err('suburb')}
        </div>
        <div>
          <label htmlFor="f-service" className={lbl}>Type of electrical service *</label>
          <select {...a11y('service')} value={values.service} onChange={set('service')} className={cx('field', errors.service && 'field-error')}>
            <option value="">Select a service…</option>
            {visibleServices().map((s) => <option key={s.id}>{s.title}</option>)}
            <option>Other / not sure</option>
          </select>
          {err('service')}
        </div>
        <fieldset>
          <legend className={lbl}>Residential or commercial? *</legend>
          <div className="grid grid-cols-2 gap-2" aria-describedby={errors.propertyType ? 'propertyType-err' : undefined}>
            {['Residential', 'Commercial'].map((o) => (
              <label key={o} className={cx('flex min-h-[50px] cursor-pointer items-center justify-center rounded-md border text-[15px] font-medium transition', values.propertyType === o ? 'border-ink bg-ink text-white' : 'border-steel-300 hover:border-ink', errors.propertyType && values.propertyType !== o && 'border-red-600')}>
                <input type="radio" name="propertyType" value={o} checked={values.propertyType === o} onChange={set('propertyType')} className="sr-only" />
                {o}
              </label>
            ))}
          </div>
          {err('propertyType')}
        </fieldset>
        <fieldset className="sm:col-span-2">
          <legend className={lbl}>Preferred contact method</legend>
          <div className="flex flex-wrap gap-2">
            {['Phone', 'Email', 'SMS'].map((o) => (
              <label key={o} className={cx('flex min-h-[44px] cursor-pointer items-center rounded-full border px-5 text-[15px] transition', values.contactMethod === o ? 'border-ink bg-ink text-white' : 'border-steel-300 hover:border-ink')}>
                <input type="radio" name="contactMethod" value={o} checked={values.contactMethod === o} onChange={set('contactMethod')} className="sr-only" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor="f-description" className={lbl}>Project description *</label>
          <textarea {...a11y('description')} rows={5} value={values.description} onChange={set('description')} placeholder="What do you need done? Include any details that help us quote — number of lights or outlets, age of the property, preferred timing." className={cx('field resize-y', errors.description && 'field-error')} />
          {err('description')}
        </div>
        <div className="sm:col-span-2">
          <span className={lbl} id="photos-label">Upload photos <span className="font-normal text-steel-500">(optional, up to {business.form.maxFiles})</span></span>
          <label
            className="flex min-h-[96px] cursor-pointer flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed border-steel-300 bg-mist px-4 py-5 text-center text-sm text-steel-600 transition hover:border-ink"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}
          >
            <Upload className="h-5 w-5 text-ink" aria-hidden />
            <span><strong className="text-ink">Choose photos</strong> or drag them here</span>
            <span className="text-xs">JPG, PNG, WEBP or HEIC · max {business.form.maxFileMB} MB each</span>
            <input type="file" accept={ACCEPT.join(',')} multiple className="sr-only" aria-labelledby="photos-label" onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }} />
          </label>
          {err('photos')}
          {files.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {files.map((f, i) => (
                <li key={f.name + i} className="flex items-center gap-2 rounded-full bg-mist py-1 pl-3 pr-1 text-sm">
                  <span className="max-w-[180px] truncate">{f.name}</span>
                  <button type="button" onClick={() => setFiles((cur) => cur.filter((_, j) => j !== i))} className="grid h-7 w-7 place-items-center rounded-full hover:bg-steel-300" aria-label={`Remove ${f.name}`}>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* Honeypot: hidden from people, often filled by bots */}
        <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden>
          <label>Company website<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>

      <button type="submit" disabled={status === 'sending'} className="mt-8 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-md bg-volt px-6 font-display text-base font-bold text-ink transition hover:bg-[#ffd21f] disabled:opacity-60">
        {status === 'sending' ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending…</> : 'Submit Quote Request'}
      </button>
      <p className="mt-4 text-center text-xs text-steel-500">We use your details only to respond to your enquiry. See our <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.</p>
    </form>
  );
}
