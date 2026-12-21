import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaPaperPlane, FaExclamationTriangle } from 'react-icons/fa';
import { COMPANY_INFO, SURVEY_TYPES } from '../../utils/constants';
import { validateSurveyRequest } from '../../utils/validation';

/* ------------------------------------------------------------------
   Survey request form
   Submissions are recorded with Netlify Forms. A static copy of this form
   lives in public/__forms.html so Netlify detects it at deploy time, and
   we POST to that file's URL (Netlify's recommended setup for React apps). Netlify stores every submission and emails it to you.
   If submission fails (e.g. offline, or running locally), the visitor
   is offered WhatsApp / email with the details pre-filled, so no lead
   is lost — and we never claim success unless it really succeeded.
   ------------------------------------------------------------------ */

const FORM_NAME = 'survey-request';

const TIMELINES = ['As soon as possible', 'Within 2 weeks', 'Within a month', 'Flexible / just enquiring'];
const CONTACT_PREFS = ['WhatsApp', 'Phone call', 'Email'];

const initialValues = {
  name: '',
  phone: '',
  email: '',
  surveyType: '',
  location: '',
  timeline: '',
  description: '',
  contactPreference: 'WhatsApp',
  'bot-field': '',
};

export const buildRequestMessage = (v) =>
  `NEW SURVEY REQUEST\n\n` +
  `Name: ${v.name}\n` +
  `Phone: ${v.phone}\n` +
  (v.email ? `Email: ${v.email}\n` : '') +
  `Preferred contact: ${v.contactPreference}\n\n` +
  `Survey type: ${v.surveyType}\n` +
  `Location: ${v.location}\n` +
  (v.timeline ? `Timeline: ${v.timeline}\n` : '') +
  (v.description ? `\nDetails: ${v.description}` : '');

const encode = (data) =>
  Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k] ?? '')}`)
    .join('&');

const inputClass = (hasError) =>
  `w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition ${
    hasError ? 'border-red-400 bg-red-50' : 'border-gray-300'
  }`;

const Field = ({ label, htmlFor, required, error, hint, children }) => (
  <div>
    <label htmlFor={htmlFor} className="block text-sm font-medium text-secondary mb-2">
      {label} {required ? <span className="text-red-600">*</span> : <span className="text-gray-400 font-normal">(optional)</span>}
    </label>
    {children}
    {hint && !error && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
    {error && (
      <p className="mt-1 text-sm text-red-600" role="alert">
        {error}
      </p>
    )}
  </div>
);

const SurveyRequestForm = ({ onSubmitSuccess }) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateSurveyRequest(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      const first = document.getElementById(Object.keys(validationErrors)[0]);
      first?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitFailed(false);
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': FORM_NAME,
          // Subject line of the notification email you receive
          subject: `New survey request: ${values.surveyType} — ${values.name}`,
          ...values,
        }),
      });
      if (!res.ok) throw new Error(`Form submission failed (${res.status})`);
      onSubmitSuccess?.({ ...values });
    } catch (err) {
      setSubmitFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const message = buildRequestMessage(values);
  const whatsappFallback = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
  const emailFallback = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Survey request: ${values.surveyType || 'Enquiry'} — ${values.name}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg p-6 md:p-8"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-secondary">Tell us about your project</h2>
        <p className="text-accent mt-1">
          It takes about a minute. We'll reply {COMPANY_INFO.responseTime} with next steps and a quotation.
        </p>
      </div>

      <form
        name={FORM_NAME}
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        <input type="hidden" name="form-name" value={FORM_NAME} />
        <p className="hidden">
          <label>
            Don't fill this out: <input name="bot-field" value={values['bot-field']} onChange={handleChange} />
          </label>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Your name" htmlFor="name" required error={errors.name}>
            <input
              type="text" id="name" name="name" autoComplete="name"
              value={values.name} onChange={handleChange}
              className={inputClass(errors.name)} placeholder="e.g. Kwame Mensah"
            />
          </Field>
          <Field label="Phone / WhatsApp number" htmlFor="phone" required error={errors.phone}>
            <input
              type="tel" id="phone" name="phone" autoComplete="tel"
              value={values.phone} onChange={handleChange}
              className={inputClass(errors.phone)} placeholder="e.g. 024 123 4567"
            />
          </Field>
        </div>

        <Field label="Email address" htmlFor="email" error={errors.email}>
          <input
            type="email" id="email" name="email" autoComplete="email"
            value={values.email} onChange={handleChange}
            className={inputClass(errors.email)} placeholder="you@example.com"
          />
        </Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Type of survey" htmlFor="surveyType" required error={errors.surveyType}>
            <select
              id="surveyType" name="surveyType"
              value={values.surveyType} onChange={handleChange}
              className={`${inputClass(errors.surveyType)} bg-white`}
            >
              <option value="">Select a service…</option>
              {SURVEY_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>
          <Field label="When do you need it?" htmlFor="timeline">
            <select
              id="timeline" name="timeline"
              value={values.timeline} onChange={handleChange}
              className={`${inputClass(false)} bg-white`}
            >
              <option value="">Select…</option>
              {TIMELINES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field
          label="Site location" htmlFor="location" required error={errors.location}
          hint="Town / area, and a landmark or GPS pin if you have one"
        >
          <input
            type="text" id="location" name="location"
            value={values.location} onChange={handleChange}
            className={inputClass(errors.location)} placeholder="e.g. East Legon, Accra — near A&C Mall"
          />
        </Field>

        <Field
          label="Project details" htmlFor="description"
          hint="Plot size, what the survey is for, and any documents you already have (indenture, old site plan…)"
        >
          <textarea
            id="description" name="description" rows="4"
            value={values.description} onChange={handleChange}
            className={inputClass(false)}
            placeholder="e.g. 100 × 70 ft plot, need a site plan for land title registration."
          />
        </Field>

        <fieldset>
          <legend className="block text-sm font-medium text-secondary mb-2">How should we contact you?</legend>
          <div className="flex flex-wrap gap-2">
            {CONTACT_PREFS.map((pref) => (
              <label
                key={pref}
                className={`cursor-pointer px-4 py-2 rounded-full border text-sm font-medium transition ${
                  values.contactPreference === pref
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-secondary border-gray-300 hover:border-primary'
                }`}
              >
                <input
                  type="radio" name="contactPreference" value={pref}
                  checked={values.contactPreference === pref}
                  onChange={handleChange} className="sr-only"
                />
                {pref}
              </label>
            ))}
          </div>
        </fieldset>

        {submitFailed && (
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-4" role="alert">
            <p className="flex items-start gap-2 text-amber-900 font-medium">
              <FaExclamationTriangle className="mt-1 flex-shrink-0" />
              We couldn't send your request just now. Please send it directly instead — your details are already filled in:
            </p>
            <div className="mt-3 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappFallback} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-700 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-green-800 transition"
              >
                <FaWhatsapp /> Send on WhatsApp
              </a>
              <a
                href={emailFallback}
                className="inline-flex items-center justify-center gap-2 bg-secondary text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-opacity-90 transition"
              >
                <FaEnvelope /> Send by email
              </a>
            </div>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-primary text-white px-6 py-4 rounded-lg font-semibold text-lg transition flex items-center justify-center gap-2 hover:bg-green-800 ${
              isSubmitting ? 'opacity-60 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? 'Sending…' : (<><FaPaperPlane /> Request My Free Quote</>)}
          </button>
          <p className="text-xs text-center text-gray-500 mt-3">
            No obligation. We only use your details to respond to this request.
          </p>
        </div>
      </form>
    </motion.div>
  );
};

export default SurveyRequestForm;
