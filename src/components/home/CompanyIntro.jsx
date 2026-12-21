import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const CompanyIntro = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="bg-white pt-10 md:pt-16 lg:pt-20 pb-10 md:pb-16 lg:pb-20" ref={ref}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              Welcome to{' '}
              <span className="text-secondary">Map</span>
              <span className="text-primary-brand">Rivo</span>{' '}
              Survey Consult
            </h2>
            <p className="text-lg text-primary font-medium mb-6">
              Your trusted partner in professional land surveying and geomatics services in Ghana.
            </p>
            <p className="text-accent mb-4 leading-relaxed">
              Led by an experienced land surveyor and supported by a growing
              network of professional collaborators, we provide comprehensive
              surveying solutions for land development, infrastructure projects,
              mining operations, and construction developments across the country.
            </p>
            <p className="text-accent mb-4 leading-relaxed">
              With offices in <strong className="text-secondary">Adenta Amanfrom, Accra</strong> and{' '}
              <strong className="text-secondary">Mile 1, Tarkwa</strong>, we serve clients in Greater Accra
              and the Western Region's mining belt, and travel to sites nationwide.
            </p>
            <p className="text-accent leading-relaxed">
              Our commitment to accuracy, reliability, and client service is
              central to every project we take on — for landowners, real estate
              developers, construction companies, and clients across Ghana.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4 mt-6 lg:mt-0"
          >
            <img
              src="/images/team/surveyor-1.png"
              alt="Surveyor at work"
              className="w-full rounded-lg shadow-lg h-48 sm:h-56 md:h-72 object-cover"
            />
            <img
              src="/images/team/surveyor-2.jpg"
              alt="Survey team reviewing field data"
              className="w-full rounded-lg shadow-lg h-48 sm:h-56 md:h-72 object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CompanyIntro;