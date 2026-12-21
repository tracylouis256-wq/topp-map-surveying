import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCalendar } from 'react-icons/fa';

const ProjectCard = ({ project, index, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card group cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View details: ${project.title}`}
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          />
        )}
        <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm">
          {project.category}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-secondary group-hover:text-primary transition">
          {project.title}
        </h3>
        
        <div className="flex items-center text-accent mb-2">
          <FaMapMarkerAlt className="mr-2 text-sm" />
          <span className="text-sm">{project.location}</span>
        </div>
        
        {project.year && (
          <div className="flex items-center text-accent mb-4">
            <FaCalendar className="mr-2 text-sm" />
            <span className="text-sm">{project.year}</span>
          </div>
        )}
        
        <p className="text-accent mb-4 line-clamp-2">
          {project.description}
        </p>
        
        <span className="text-primary font-semibold group-hover:underline">
          View Details →
        </span>
      </div>
    </motion.div>
  );
};

export default ProjectCard;