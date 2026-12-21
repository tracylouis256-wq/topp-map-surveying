import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaMap, 
  FaRuler, 
  FaHardHat, 
  FaPaperPlane,
  FaDraftingCompass 
} from 'react-icons/fa';

const ServiceList = ({ services }) => {
  const getIcon = (iconName) => {
    switch(iconName) {
      case 'FaMap': return <FaMap className="text-3xl" />;
      case 'FaRuler': return <FaRuler className="text-3xl" />;
      case 'FaHardHat': return <FaHardHat className="text-3xl" />;
      case 'FaPaperPlane':
      case 'FaDrone': return <FaPaperPlane className="text-3xl" />;
      case 'FaDraftingCompass': return <FaDraftingCompass className="text-3xl" />;
      default: return <FaMap className="text-3xl" />;
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className={index === services.length - 1 ? 'col-span-2 md:col-span-1' : ''}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                to={`#${service.id}`}
                className="block h-full bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition cursor-pointer text-center group"
              >
                <div className="text-primary mb-3 flex justify-center group-hover:scale-110 transition">
                  {getIcon(service.icon)}
                </div>
                <h3 className="font-semibold text-sm text-secondary">{service.title}</h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceList;