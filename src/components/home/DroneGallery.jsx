import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaTimes, FaExpand } from 'react-icons/fa';
import galleryData from '../../../content/drone-gallery.json';

const DroneGallery = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedImage, setSelectedImage] = useState(null);

  const { title, subtitle, disclaimer, images = [] } = galleryData;

  const step = useCallback(
    (dir) => {
      setSelectedImage((current) => {
        if (!current) return current;
        const i = images.findIndex((img) => img.url === current.url);
        return images[(i + dir + images.length) % images.length];
      });
    },
    [images]
  );

  // Keyboard: Esc closes, arrows move. Also lock page scroll while open.
  useEffect(() => {
    if (!selectedImage) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedImage(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedImage, step]);

  // Hide the whole section if there are no images — no awkward empty grid
  if (!images.length) return null;

  // With 5, 8, 11… images the last row would have a gap: make the first one wide.
  const widenFirst = images.length % 3 === 2;

  return (
    <section className="py-20 bg-gray-50" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 max-w-3xl mx-auto"
        >
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle mb-4">{subtitle}</p>
          {disclaimer && (
            <p className="text-sm text-gray-600 italic">{disclaimer}</p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative group cursor-pointer overflow-hidden rounded-lg shadow-lg ${
                widenFirst && index === 0 ? 'lg:col-span-2' : ''
              }`}
              onClick={() => setSelectedImage(image)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedImage(image);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`View ${image.title}`}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                  <FaExpand className="text-white text-2xl" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/50 to-transparent p-4 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-white font-bold text-lg">{image.title}</h3>
                <p className="text-gray-200 text-sm line-clamp-2">{image.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.title}
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 text-white bg-white/10 hover:bg-white/25 p-3 rounded-full transition-colors"
              aria-label="Close gallery"
              autoFocus
            >
              <FaTimes size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative max-w-6xl w-full max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="relative h-full flex flex-col">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-t-lg"
                />

                <div className="bg-gradient-to-t from-black via-black/95 to-transparent p-6 rounded-b-lg">
                  <h3 className="text-white text-2xl font-bold mb-2">{selectedImage.title}</h3>
                  <p className="text-gray-300 text-lg">{selectedImage.description}</p>
                  {disclaimer && (
                    <p className="text-xs text-gray-500 mt-4 italic">{disclaimer}</p>
                  )}
                </div>
              </div>

              {/* Prev */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <button
                  onClick={(e) => { e.stopPropagation(); step(-1); }}
                  className="bg-black/50 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/25 transition-colors"
                  aria-label="Previous image"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              </div>

              {/* Next */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <button
                  onClick={(e) => { e.stopPropagation(); step(1); }}
                  className="bg-black/50 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/25 transition-colors"
                  aria-label="Next image"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default DroneGallery;