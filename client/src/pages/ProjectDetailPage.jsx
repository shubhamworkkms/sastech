import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Loader2 } from 'lucide-react';
import api, { resolveMediaUrl } from '../services/api';
import { useSite } from '../context/SiteContext';
import SeoHead from '../components/SeoHead';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { projects, openEnquiryModal } = useSite();
  const [project, setProject] = useState(() => projects.find((p) => p.slug === slug) || null);
  const [loading, setLoading] = useState(!project);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await api.get(`/projects/${slug}`);
        if (active) setProject(res.data.project);
      } catch {
        if (active) setNotFound(true);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#08A9D5]" />
      </div>
    );
  }

  if (notFound || !project) {
    return (
      <div className="section-container py-24 text-center">
        <h1 className="text-3xl font-extrabold text-[#203B60]">Project Not Found</h1>
        <Link to="/projects" className="btn-cyan mt-6">
          Back to Portfolio
        </Link>
      </div>
    );
  }

  const gallery = [
    ...(project.coverImage ? [{ url: project.coverImage, caption: project.title }] : []),
    ...(project.images || []),
  ];

  return (
    <div>
      <SeoHead title={`${project.title} | SAS Techs Portfolio`} description={project.shortDescription} />

      <section className="bg-gradient-to-b from-[#EAF4FC] to-white py-14">
        <div className="section-container">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#08A9D5] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold text-[#08A9D5] shadow-sm">
                {project.category}
              </span>
              <h1 className="mt-3 text-3xl font-extrabold text-[#203B60] sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal({
                      formType: 'quote',
                      defaultService: 'Web Application Development',
                      title: `Build a Project Like ${project.title}`,
                    })
                  }
                  className="btn-cyan"
                >
                  Request a Similar Project
                  <ArrowRight className="h-4 w-4" />
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline"
                  >
                    Visit Live Link
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-3xl border border-[#DCEAF7] bg-white p-6 shadow-card">
                <h2 className="text-lg font-bold text-[#203B60]">Technologies Used</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(project.technologies || []).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl bg-[#EAF4FC] px-3 py-1.5 text-xs font-bold text-[#203B60]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.deliverables?.length > 0 && (
                  <>
                    <h2 className="mt-6 text-lg font-bold text-[#203B60]">Key Deliverables</h2>
                    <ul className="mt-3 space-y-2">
                      {project.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#08A9D5]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          {gallery.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-extrabold text-[#203B60]">Project Visuals</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {gallery.map((img, i) => (
                  <div
                    key={`${img.url}-${i}`}
                    className="overflow-hidden rounded-3xl border border-[#DCEAF7] bg-white p-3 shadow-card"
                  >
                    <img
                      src={resolveMediaUrl(img.url)}
                      alt={img.caption || project.title}
                      className="w-full rounded-2xl object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

