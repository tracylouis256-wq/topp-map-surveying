import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaTimes, FaMapMarkerAlt, FaCalendar, FaTools, FaImages, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

/* Shows one project from the CMS. Only renders the fields that were filled
   in — no invented defaults (fake coordinates, "Client not specified", etc). */
const ProjectModal = ({ project, onClose }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const gallery = project?.gallery || [];
  const lightboxOpen = lightboxIndex !== null;

  const step = useCallback(
    (dir) => setLightboxIndex((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length)),
    [gallery.length]
  );

  // Esc closes the lightbox first, then the modal. Arrows move the lightbox.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) setLightboxIndex(null);
        else onClose();
      }
      if (lightboxOpen && e.key === 'ArrowRight') step(1);
      if (lightboxOpen && e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxOpen, onClose, step]);

  if (!project) return null;

  const { title, category, region, location, year, client, description, equipment, coordinates, image } = project;

  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 md:h-96 bg-gray-100">
              {image && <img src={image} alt={title} className="w-full h-full object-cover" />}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition"
                aria-label="Close project details"
                autoFocus
              >
                <FaTimes size={22} />
              </button>
              {category && (
                <div className="absolute top-4 left-4 bg-primary text-white px-4 py-2 rounded-lg font-semibold">
                  {category} Survey
                </div>
              )}
            </div>

            <div className="p-6 md:p-8">
              <h2 className="text-3xl font-bold mb-1 text-secondary">{title}</h2>
              {region && <p className="text-accent mb-4">{region}</p>}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6 bg-gray-50 p-4 rounded-lg">
                {location && (
                  <div className="flex items-center text-accent">
                    <FaMapMarkerAlt className="mr-2 text-primary flex-shrink-0" />
                    <span className="text-sm">{location}</span>
                  </div>
                )}
                {year && (
                  <div className="flex items-center text-accent">
                    <FaCalendar className="mr-2 text-primary flex-shrink-0" />
                    <span className="text-sm">Completed {year}</span>
                  </div>
                )}
                {client && (
                  <div className="flex items-center text-accent md:col-span-2">
                    <span className="font-semibold mr-2 text-secondary">Client:</span>
                    <span className="text-sm">{client}</span>
                  </div>
                )}
              </div>

              {description && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-3 text-secondary">Project overview</h3>
                  <p className="text-accent leading-relaxed whitespace-pre-line">{description}</p>
                </div>
              )}

              {equipment && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-3 text-secondary">Equipment used</h3>
                  <div className="flex items-center text-accent bg-primary/5 p-3 rounded-lg">
                    <FaTools className="mr-2 text-primary" />
                    <span>{equipment}</span>
                  </div>
                </div>
              )}

              {gallery.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2 text-secondary">
                    <FaImages className="text-primary" /> Project gallery
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {gallery.map((src, index) => (
                      <button
                        key={src}
                        type="button"
                        className="relative group rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary"
                        onClick={() => setLightboxIndex(index)}
                        aria-label={`Open image ${index + 1} of ${gallery.length}`}
                      >
                        <img src={src} alt="" loading="lazy" className="h-24 w-full object-cover group-hover:opacity-90 transition" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {coordinates && (
                <p className="text-xs text-accent border-t border-gray-200 pt-4 mb-6">
                  <strong>Approximate location:</strong> {coordinates[0].toFixed(4)}°, {coordinates[1].toFixed(4)}°
                </p>
              )}

              <div className="bg-secondary text-white rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-medium">Need a similar survey?</p>
                <Link
                  to="/request-survey"
                  onClick={onClose}
                  className="inline-block text-center bg-primary px-5 py-2.5 rounded-lg font-semibold hover:bg-green-700 transition"
                >
                  Request a quote
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[130] bg-black/95 flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/25 p-3 rounded-full transition z-10"
              aria-label="Close image"
            >
              <FaTimes size={22} />
            </button>
            {gallery.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); step(-1); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/25 p-3 rounded-full transition z-10"
                  aria-label="Previous image"
                >
                  <FaChevronLeft size={22} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); step(1); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/25 p-3 rounded-full transition z-10"
                  aria-label="Next image"
                >
                  <FaChevronRight size={22} />
                </button>
              </>
            )}
            <div className="absolute top-4 left-4 text-white bg-white/10 px-4 py-2 rounded-lg text-sm">
              {lightboxIndex + 1} / {gallery.length}
            </div>
            <img
              src={gallery[lightboxIndex]}
              alt={`${title} — image ${lightboxIndex + 1}`}
              className="max-w-[92vw] max-h-[85vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectModal;
