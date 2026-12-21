/* ------------------------------------------------------------------
   Single source of truth for projects written by the CMS (Decap).
   Every file in content/projects/*.json becomes one project object.
   Used by the Projects page, the Project Map and the navigation.
   ------------------------------------------------------------------ */
const projectModules = import.meta.glob('../../content/projects/*.json', { eager: true });

export const normalizeCoordinates = (coords) => {
  if (!coords) return null;
  if (Array.isArray(coords) && coords.length === 2) {
    const [lat, lng] = coords.map(Number);
    return Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : null;
  }
  if (coords.lat != null && coords.lng != null) {
    const lat = Number(coords.lat);
    const lng = Number(coords.lng);
    return Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : null;
  }
  return null;
};

/* Gallery entries from Decap can be plain strings or { image: '...' } */
const normalizeGallery = (gallery) =>
  (Array.isArray(gallery) ? gallery : [])
    .map((g) => (typeof g === 'string' ? g : g?.image))
    .filter(Boolean);

const loadProjects = () => {
  const list = Object.entries(projectModules).map(([path, mod]) => {
    const raw = mod.default || mod;
    const slug = raw.slug || path.split('/').pop().replace('.json', '');
    return {
      id: slug,
      slug,
      title: raw.title || '',
      location: raw.location || '',
      description: raw.description || '',
      image: raw.coverImage || raw.image || '',
      gallery: normalizeGallery(raw.gallery),
      // Keep the category exactly as entered in the CMS (e.g. "Cadastral")
      category: raw.category || 'General',
      year: raw.year || '',
      client: raw.client || '',
      equipment: raw.equipment || '',
      region: raw.region || '',
      featured: !!raw.featured,
      coordinates: normalizeCoordinates(raw.coordinates),
    };
  });
  // Featured first, then newest first
  return list.sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) ||
      (Number(b.year) || 0) - (Number(a.year) || 0)
  );
};

export const PROJECTS = loadProjects();
export const PLOTTED_PROJECTS = PROJECTS.filter((p) => p.coordinates);
export const HAS_PROJECTS = PROJECTS.length > 0;
export const HAS_PLOTTED_PROJECTS = PLOTTED_PROJECTS.length > 0;
