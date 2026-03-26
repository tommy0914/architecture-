import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, PROJECT_CATEGORIES } from '@/data/projects';
import type { Project } from '@/data/projects';
import { sanityClient, sanityConfigured, urlFor } from '@/lib/sanity';
import groq from 'groq';

type SanityProject = {
  _id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Urban Design';
  coverImage: unknown;
  year?: string;
  location?: string;
  href?: string;
  featured?: boolean;
  slug?: { current?: string };
};

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [remoteProjects, setRemoteProjects] = useState<Project[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!sanityConfigured || !sanityClient) return;

      try {
        const results = await sanityClient.fetch<SanityProject[]>(
          groq`*[_type=="project"]|order(featured desc, year desc, _createdAt desc){
            _id,
            title,
            category,
            coverImage,
            year,
            location,
            href,
            featured,
            slug
          }`
        );

        const mapped: Project[] = results
          .map((p) => {
            const img =
              urlFor(p.coverImage)?.width(1200).height(1600).fit('crop').url() ??
              '';

            return {
              id: p.slug?.current || p._id,
              title: p.title,
              category: p.category,
              image: {
                src: img,
                alt: `${p.title} cover image`,
              },
              year: p.year,
              location: p.location,
              href: p.href,
              featured: p.featured,
            };
          })
          .filter((p) => p.image.src);

        if (!cancelled) {
          setRemoteProjects(mapped);
          setLoadError(null);
        }
      } catch (e) {
        if (!cancelled) {
          setLoadError('Could not load projects right now.');
          setRemoteProjects(null);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const projects = remoteProjects ?? PROJECTS;

  const filtered = useMemo(() => {
    return filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter);
  }, [filter, projects]);

  return (
    <section id="projects" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
        <h2 className="font-playfair text-4xl md:text-5xl">Selected Works</h2>
        <div className="flex flex-wrap gap-6 text-xs uppercase tracking-widest font-semibold">
          {PROJECT_CATEGORIES.map((cat) => (
            <button 
              key={cat} 
              onClick={() => setFilter(cat)} 
              className={`pb-1 transition-all ${filter === cat ? "border-b-2 border-slate-900" : "opacity-40 hover:opacity-70"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loadError && (
        <p className="font-inter text-sm text-slate-500 mb-8">{loadError}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        <AnimatePresence mode='popLayout'>
          {filtered.map((project) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={project.id} 
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-100 mb-4">
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer">
                    <img 
                      src={project.image.src} 
                      alt={project.image.alt} 
                      loading="lazy"
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" 
                    />
                  </a>
                ) : (
                  <img 
                    src={project.image.src} 
                    alt={project.image.alt} 
                    loading="lazy"
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" 
                  />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
              </div>
              <p className="text-[10px] uppercase tracking-tighter opacity-50 mb-1">{project.category}</p>
              <h3 className="font-playfair text-lg md:text-xl">{project.title}</h3>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
