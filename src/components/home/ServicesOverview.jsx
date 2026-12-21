import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import {
  FaMap,
  FaRuler,
  FaHardHat,
  FaDraftingCompass,
  FaPaperPlane
} from 'react-icons/fa';

const ServicesOverview = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: <FaMap className="text-4xl text-primary" />,
      title: 'Cadastral and Site Plans',
      description: 'Cadastral surveys and site plans supporting property boundaries, demarcation and land registration.',
      link: '/services#cadastral'
    },
    {
      icon: <FaRuler className="text-4xl text-primary" />,
      title: 'Topographic and Boundary Surveys',
      description: 'Topographic mapping and boundary determination for development, engineering and land-use projects.',
      link: '/services#topographic'
    },
    {
      icon: <FaHardHat className="text-4xl text-primary" />,
      title: 'Construction and Mine Surveys',
      description: 'Setting out, level control and survey support for construction, mining and infrastructure works.',
      link: '/services#construction'
    },
    {
      icon: <FaPaperPlane className="text-4xl text-primary" />,
      title: 'UAV / Drone Surveys',
      description: 'Aerial mapping and site documentation on qualifying projects where equipment and personnel are available.',
      link: '/services#drone'
    },
    {
      icon: <FaDraftingCompass className="text-4xl text-primary" />,
      title: 'Architectural Drawing & Planning Support',
      description: 'Floor plans, site layouts and CAD drafting prepared in coordination with survey data.',
      link: '/services#architectural'
    }
  ];

  return (
    <section className="py-20 bg-gray-50" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Surveying, geospatial and planning support for land and development projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card p-6 flex flex-col hover:-translate-y-1"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-secondary">{service.title}</h3>
              <p className="text-accent mb-4 flex-grow">{service.description}</p>
              <Link
                to={service.link}
                className="text-primary font-semibold hover:underline self-start"
              >
                Learn More →
              </Link>
            </motion.div>
          ))}

          {/* 6th tile fills the grid and gives undecided visitors a next step */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: services.length * 0.1 }}
            className="rounded-xl p-6 bg-secondary text-white flex flex-col justify-between shadow-lg"
          >
            <div>
              <h3 className="text-xl font-semibold mb-3">Not sure which survey you need?</h3>
              <p className="text-gray-300 mb-6">
                Tell us about your land or project and we'll recommend the right survey — and give you a clear quotation.
              </p>
            </div>
            <Link
              to="/request-survey"
              className="inline-block self-start bg-primary text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Ask for advice →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;