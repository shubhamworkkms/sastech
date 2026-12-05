import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { resolveMediaUrl } from '../services/api';
import SeoHead from '../components/SeoHead';

export default function ProjectsPage() {
  const { projects, openEnquiryModal } = useSite();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ['All', ...cats];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div>
      <SeoHead
        title="Our Projects & Portfolio | SAS Techs"
        description="Browse custom websites, MERN stack web applications, e-commerce stores, and enterprise portals built by SAS Techs."
      />

      <section className="bg-gradient-to-b from-[#EAF4FC] to-white py-14 sm:py-18">
        <div className="section-container text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#08A9D5] shadow-sm">
            Portfolio
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-[#203B60] sm:text-5xl">
            Our Featured Work &amp; Case Studies
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Explore real web applications, industry portals, and digital storefronts engineered for performance and business conversion.
          </p>

          <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by project name or technology (e.g., React, MongoDB, Laravel)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-11 py-3 shadow-sm"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    selectedCategory === cat
                      ? 'bg-[#08A9D5] text-white shadow-sm'
                      : 'border border-[#DCEAF7] bg-white text-[#203B60] hover:bg-[#EAF4FC]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC]/60 py-14">
        <div className="section-container">
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-[#DCEAF7] bg-white p-12 text-center">
              <p className="text-base font-semibold text-[#203B60]">No projects match your filters.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-3 text-sm font-bold text-[#08A9D5] hover:underline"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <div
                  key={project._id || project.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DCEAF7] bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glass"
                >
                  <div>
                    <Link to={`/projects/${project.slug}`} className="block overflow-hidden bg-[#EAF4FC]">
                      <img
                        src={resolveMediaUrl(project.coverImage) || '/images/projects/healthcare-portal.svg'}
                        alt={project.title}
                        loading="lazy"
                        className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#EAF4FC] px-3 py-1 text-xs font-bold text-[#08A9D5]">
                          {project.category}
                        </span>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#08A9D5]"
                          >
                            Live URL
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>

                      <Link to={`/projects/${project.slug}`}>
                        <h2 className="mt-3 text-xl font-bold text-[#203B60] group-hover:text-[#08A9D5] transition-colors">
                          {project.title}
                        </h2>
                      </Link>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {(project.technologies || []).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg bg-[#F5F8FC] px-2.5 py-1 text-xs font-medium text-[#203B60]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#08A9D5] hover:underline"
                    >
                      View Project
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiryModal({
                          formType: 'quote',
                          defaultService: 'Web Application Development',
                          title: `Request Similar Solution to ${project.title}`,
                        })
                      }
                      className="text-xs font-bold text-[#203B60] hover:text-[#08A9D5]"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

