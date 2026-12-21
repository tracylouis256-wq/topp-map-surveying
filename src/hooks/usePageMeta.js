import { useEffect } from 'react';

const SITE = 'MapRivo Survey Consult';

/* Sets a unique <title> and meta description for each page,
   so Google and browser tabs show the right page name. */
export const usePageMeta = (title, description) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} — Professional Land Surveying in Ghana`;
    if (description) {
      const tag = document.querySelector('meta[name="description"]');
      if (tag) tag.setAttribute('content', description);
    }
  }, [title, description]);
};
