import React, { useEffect, useState, useRef, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { PLOTTED_PROJECTS } from '../../utils/projects';

/* Marker colours by category (matches the legend). Markers are drawn with
   CSS instead of images hot-linked from GitHub, so they can't break. */
const CATEGORY_COLORS = {
  cadastral: '#DC2626',
  boundary: '#DC2626',
  road: '#2563EB',
  construction: '#2563EB',
  topographic: '#16A34A',
  mining: '#EA580C',
  drone: '#9333EA',
  engineering: '#CA8A04',
  heritage: '#DB2777',
};

const iconCache = {};
const getMarkerIcon = (category) => {
  const key = String(category || '').toLowerCase();
  const color = CATEGORY_COLORS[key] || '#0B2D6B';
  if (!iconCache[color]) {
    iconCache[color] = L.divIcon({
      className: '',
      html: `<span style="display:block;width:22px;height:22px;border-radius:50% 50% 50% 0;background:${color};transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)"></span>`,
      iconSize: [22, 22],
      iconAnchor: [11, 22],
      popupAnchor: [0, -22],
    });
  }
  return iconCache[color];
};

/* Fly-to helper */
const FlyToLocation = ({ coordinates, shouldFly }) => {
  const map = useMap();
  useEffect(() => {
    if (shouldFly && coordinates) {
      map.flyTo(coordinates, 14, { animate: true, duration: 2 });
    }
  }, [shouldFly, coordinates, map]);
  return null;
};

const ProjectMap = () => {
  const projects = PLOTTED_PROJECTS;
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCoordinates, setSelectedCoordinates] = useState(null);
  const [shouldFly, setShouldFly] = useState(false);
  const mapSectionRef = useRef(null);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setSelectedCoordinates(project.coordinates);
    setShouldFly(true);

    if (mapSectionRef.current) {
      mapSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => setShouldFly(false), 500);
  };

  const ghanaBounds = useMemo(
    () => [
      [4.5, -3.5],
      [11.5, 1.5],
    ],
    []
  );

  /* ---------------- COMING SOON STATE ---------------- */
  if (!projects || projects.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 py-16 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <div className="mx-auto mb-6 w-14 h-1 bg-primary" />
          <h3 className="text-2xl md:text-3xl font-bold mb-3 text-secondary">
            Project Map Coming Soon
          </h3>
          <p className="text-accent leading-relaxed mb-4">
            As survey work is completed and clients grant permission to share their project
            locations, verified sites will be plotted here.
          </p>
          <p className="text-sm text-gray-500">
            In the meantime, we welcome enquiries about surveying, geospatial or planning work
            relevant to your project.
          </p>
        </div>
      </div>
    );
  }

  /* ---------------- POPULATED MAP ---------------- */
  return (
    <div className="space-y-8">
      <div ref={mapSectionRef} className="scroll-mt-24">
        <div className="h-[500px] w-full rounded-lg overflow-hidden shadow-lg border border-gray-200 relative">
          <MapContainer
            bounds={ghanaBounds}
            style={{ height: '100%', width: '100%' }}
            zoom={6}
            scrollWheelZoom={true}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            {selectedCoordinates && (
              <FlyToLocation coordinates={selectedCoordinates} shouldFly={shouldFly} />
            )}

            {projects.map((project) => (
              <Marker
                key={project.id}
                position={project.coordinates}
                icon={getMarkerIcon(project.category)}
                eventHandlers={{
                  click: () => {
                    setSelectedProject(project);
                    setSelectedCoordinates(project.coordinates);
                  },
                }}
              >
                <Popup>
                  <div className="p-2 max-w-xs">
                    <h3 className="font-bold text-primary text-lg mb-1">{project.title}</h3>
                    <p className="text-sm text-accent mb-2">{project.location}</p>
                    <p className="text-sm mb-2">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {project.category}
                      </span>
                      {project.year && (
                        <span className="text-xs bg-gray-100 text-accent px-2 py-1 rounded-full">
                          {project.year}
                        </span>
                      )}
                    </div>
                    {project.client && (
                      <p className="text-xs mt-2 text-accent">
                        <strong>Client:</strong> {project.client}
                      </p>
                    )}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg text-xs z-[1000]">
            <p className="font-semibold mb-2">Project Types:</p>
            <div className="space-y-1">
              <LegendRow color="bg-red-500" label="Cadastral / Boundary" />
              <LegendRow color="bg-blue-500" label="Road / Construction" />
              <LegendRow color="bg-green-500" label="Topographic" />
              <LegendRow color="bg-orange-500" label="Mining" />
              <LegendRow color="bg-purple-500" label="Drone / Aerial" />
              <LegendRow color="bg-yellow-500" label="Engineering" />
              <LegendRow color="bg-pink-500" label="Heritage" />
            </div>
          </div>

          {/* Count */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-lg text-xs z-[1000]">
            <span className="font-semibold">{projects.length}</span>{' '}
            {projects.length === 1 ? 'Project' : 'Projects'} plotted
          </div>
        </div>
      </div>

      {/* List */}
      <div className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">
            Plotted Projects ({projects.length})
          </h3>
          <p className="text-sm text-accent">Click any project to view it on the map</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto p-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`bg-white p-4 rounded-lg shadow border cursor-pointer transition-all hover:shadow-md transform hover:-translate-y-1 ${
                selectedProject?.id === project.id
                  ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
                  : 'border-gray-100 hover:border-primary/50'
              }`}
              onClick={() => handleProjectClick(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleProjectClick(project);
                }
              }}
              role="button"
              tabIndex={0}
            >
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-primary">{project.title}</h4>
                {project.region && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {project.region}
                  </span>
                )}
              </div>
              <p className="text-sm text-accent mt-1">{project.location}</p>
              <p className="text-xs mt-2 text-gray-600 line-clamp-2">{project.description}</p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-xs bg-gray-100 text-accent px-2 py-1 rounded">
                  {project.category}
                </span>
                {project.year && <span className="text-xs text-accent">{project.year}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LegendRow = ({ color, label }) => (
  <div className="flex items-center gap-2">
    <span className={`w-3 h-3 rounded-full ${color}`} />
    <span>{label}</span>
  </div>
);

export default ProjectMap;