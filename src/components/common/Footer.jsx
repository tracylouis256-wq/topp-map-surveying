import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa';
import {
  COMPANY_INFO,
  SOCIAL_LINKS,
  SOCIAL_ORDER,
  SERVICE_LINKS,
  TEL_BASE,
  MAILTO_BASE,
} from '../../utils/constants';
import { HAS_PLOTTED_PROJECTS } from '../../utils/projects';

const ICONS = {
  whatsapp: FaWhatsapp,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  twitter: FaTwitter,
  youtube: FaYoutube,
};

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  ...(HAS_PLOTTED_PROJECTS ? [{ label: 'Project Map', to: '/project-map' }] : []),
  { label: 'Request a Quote', to: '/request-survey' },
];

const linkClass = 'text-gray-300 hover:text-primary-light transition';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Company Info */}
          <div>
            <p className="text-2xl font-black mb-1">
              <span className="text-white">Map</span>
              <span className="text-primary-brand">Rivo</span>
            </p>
            <p className="text-xs tracking-[0.2em] text-gray-400 mb-4 uppercase">Survey Consult</p>
            <p className="text-gray-300 mb-6">
              Professional land surveying and geomatics consulting, providing accurate and reliable
              surveying services across Ghana from our offices in Accra and Tarkwa.
            </p>
            <div className="flex flex-wrap gap-3">
              {SOCIAL_ORDER.map((key) => {
                const url = SOCIAL_LINKS[key];
                const Icon = ICONS[key];
                if (!url || !Icon) return null;
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key === 'whatsapp' ? 'Chat on WhatsApp' : key}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services — same names as the Services page, each links to its section */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Our Services</h2>
            <ul className="space-y-2">
              {SERVICE_LINKS.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`} className={linkClass}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Contact Us</h2>
            <div className="space-y-3">
              {COMPANY_INFO.offices.map((o) => (
                <div key={o.name} className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-primary-light mt-1 flex-shrink-0" />
                  <span className="text-gray-300">
                    <span className="block text-white text-sm font-medium">{o.name}</span>
                    {o.area}, {o.city}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-3">
                <FaPhone className="text-primary-light flex-shrink-0" />
                <a href={TEL_BASE} className={linkClass}>{COMPANY_INFO.phone}</a>
              </div>
              <div className="flex items-start gap-3">
                <FaEnvelope className="text-primary-light mt-1 flex-shrink-0" />
                <a href={MAILTO_BASE} className={`${linkClass} break-all`}>{COMPANY_INFO.email}</a>
              </div>
              <Link
                to="/request-survey"
                className="inline-block mt-3 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition"
              >
                Request a Free Quote
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-300">
            © {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 mt-2 tracking-widest uppercase">{COMPANY_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
