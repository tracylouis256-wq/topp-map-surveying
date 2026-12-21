import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaWhatsapp } from 'react-icons/fa';
import { COMPANY_INFO } from '../../utils/constants';
import { buildRequestMessage } from './SurveyRequestForm';

const Row = ({ label, value }) =>
  value ? (
    <div className="flex gap-2 py-1">
      <dt className="font-semibold text-secondary w-32 flex-shrink-0">{label}</dt>
      <dd className="text-accent break-words">{value}</dd>
    </div>
  ) : null;

const RequestSuccess = ({ requestData }) => {
  const data = requestData || {};
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    buildRequestMessage(data)
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-xl shadow-lg p-8 text-center"
    >
      <div className="flex justify-center mb-4">
        <FaCheckCircle className="text-6xl text-primary" />
      </div>
      <h2 className="text-2xl font-bold mb-3 text-secondary">Thank you{data.name ? `, ${data.name.split(' ')[0]}` : ''} — request received</h2>
      <p className="text-accent mb-6 max-w-lg mx-auto">
        We've received your survey request and will contact you by{' '}
        <strong>{{ 'Phone call': 'phone', Email: 'email' }[data.contactPreference] || 'WhatsApp'}</strong>{' '}
        {COMPANY_INFO.responseTime}.
      </p>

      <dl className="bg-gray-50 p-5 rounded-lg mb-6 text-left text-sm">
        <h3 className="font-semibold mb-2 text-secondary">Your request</h3>
        <Row label="Name" value={data.name} />
        <Row label="Phone" value={data.phone} />
        <Row label="Email" value={data.email} />
        <Row label="Survey type" value={data.surveyType} />
        <Row label="Location" value={data.location} />
        <Row label="Timeline" value={data.timeline} />
      </dl>

      <p className="text-sm text-accent mb-4">Urgent? Send the same details to us on WhatsApp now:</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition flex items-center justify-center gap-2"
        >
          <FaWhatsapp /> Message us on WhatsApp
        </a>
        <Link
          to="/services"
          className="border-2 border-secondary text-secondary px-6 py-3 rounded-lg font-semibold hover:bg-secondary hover:text-white transition"
        >
          Browse our services
        </Link>
      </div>
    </motion.div>
  );
};

export default RequestSuccess;
