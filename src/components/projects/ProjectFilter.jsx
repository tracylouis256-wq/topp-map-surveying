import React from 'react';

/* Builds the filter buttons from the categories that actually exist in the
   CMS content, so every button matches at least one project. */
const ProjectFilter = ({ selectedFilter, onFilterChange, categories = ['all'] }) => (
  <div className="flex flex-wrap gap-3 justify-center" role="group" aria-label="Filter projects by category">
    {categories.map((value) => (
      <button
        key={value}
        type="button"
        onClick={() => onFilterChange(value)}
        aria-pressed={selectedFilter === value}
        className={`px-5 py-2 rounded-full font-medium transition border ${
          selectedFilter === value
            ? 'bg-primary text-white border-primary'
            : 'bg-white text-secondary border-gray-200 hover:border-primary'
        }`}
      >
        {value === 'all' ? 'All Projects' : value}
      </button>
    ))}
  </div>
);

export default ProjectFilter;
