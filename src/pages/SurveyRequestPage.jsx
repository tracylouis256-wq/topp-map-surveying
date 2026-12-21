import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SurveyRequestForm from '../components/request/SurveyRequestForm';
import RequestSuccess from '../components/request/RequestSuccess';
import { FaCheckCircle, FaPhone, FaEnvelope, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';
import { COMPANY_INFO, TEL_BASE, MAILTO_BASE, WHATSAPP_BASE } from '../utils/constants';
import { usePageMeta } from '../hooks/usePageMeta';

/* Keep these claims consistent with the homepage "Why Choose Us" section */
const reasons = [
  {
    title: 'Led by an experienced surveyor',
    text: 'Directed by a land surveyor with a background in cadastral and field surveying.',
  },
  {
    title: 'Professional instrumentation',
    text: 'GNSS RTK and total station methods, with digital processing and CAD drafting.',
  },
  {
    title: 'Transparent quotations',
    text: 'Scope and cost agreed in advance — no surprises on the final invoice.',
  },
];

const SurveyRequestPage = () => {
  usePageMeta(
    'Request a Survey Quote',
    'Request a free, no-obligation quotation for cadastral, topographic, construction or drone surveys anywhere in Ghana.'
  );
  const [submitted, setSubmitted] = useState(false);
  const [requestData, setRequestData] = useState(null);

  const handleSubmitSuccess = (data) => {
    setRequestData(data);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-20 pb-16">
      {/* Hero Section */}
      <section className="bg-secondary text-white py-14">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Request a Free Survey Quote
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Share a few details about your site and we'll come back with a clear scope and quotation.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              {!submitted ? (
                <SurveyRequestForm onSubmitSuccess={handleSubmitSuccess} />
              ) : (
                <RequestSuccess requestData={requestData} />
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white rounded-xl shadow-lg p-8 lg:sticky lg:top-28"
              >
                <h2 className="text-xl font-bold mb-6 text-secondary">Why work with us</h2>

                <ul className="space-y-4 mb-8">
                  {reasons.map((r) => (
                    <li key={r.title} className="flex items-start gap-3">
                      <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-secondary">{r.title}</h3>
                        <p className="text-sm text-accent">{r.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="font-semibold mb-4 text-secondary">Prefer to talk now?</h3>
                  <div className="space-y-3">
                    <a href={TEL_BASE} className="flex items-center gap-3 text-accent hover:text-primary transition">
                      <FaPhone className="text-primary" />
                      <span>{COMPANY_INFO.phone}</span>
                    </a>
                    <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-accent hover:text-primary transition">
                      <FaWhatsapp className="text-primary" />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <a href={MAILTO_BASE} className="flex items-center gap-3 text-accent hover:text-primary transition break-all">
                      <FaEnvelope className="text-primary flex-shrink-0" />
                      <span>{COMPANY_INFO.email}</span>
                    </a>
                    {COMPANY_INFO.offices.map((o) => (
                      <p key={o.name} className="flex items-start gap-3 text-accent">
                        <FaMapMarkerAlt className="text-primary mt-1 flex-shrink-0" />
                        <span>
                          <span className="font-medium text-secondary">{o.name}:</span> {o.area}, {o.city}
                        </span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-accent">
                    <span className="font-semibold text-secondary">Response time:</span> we typically reply{' '}
                    {COMPANY_INFO.responseTime}.
                  </p>
                </div>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SurveyRequestPage;
