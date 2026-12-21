import React from 'react';
import { motion } from 'framer-motion';
import ProjectMap from '../components/map/ProjectMap';

import { HAS_PLOTTED_PROJECTS } from '../utils/projects';
import { usePageMeta } from '../hooks/usePageMeta';

const ProjectMapPage = () => {
  usePageMeta('Project Map', 'Map of survey project locations completed by MapRivo Survey Consult across Ghana.');
  const showMap = HAS_PLOTTED_PROJECTS;

  return (
    <div className="pt-20 pb-16">
      {/* Hero Section */}
      <section className="bg-secondary text-white py-16">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Interactive Project Map
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            {showMap
              ? 'Explore our survey project locations across Ghana.'
              : 'Verified project locations will be published here as engagements are completed.'}
          </motion.p>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <ProjectMap />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProjectMapPage;