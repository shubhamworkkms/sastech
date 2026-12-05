import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { resolveMediaUrl } from '../services/api';
import SeoHead from '../components/SeoHead';
import IconResolver from '../components/IconResolver';

export default function ServicesPage() {
  const { services, openEnquiryModal } = useSite();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(services.map((s) => s.category).filter(Boolean)));
    return ['All', ...cats];
  }, [services]);

  const filteredServices = useMemo(() => {
    return services.filter((s) => {
      const matchCat = selectedCategory === 'All' || s.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [services, selectedCategory, searchQuery]);

  return (
    <div>
      <SeoHead
        title="Web Development Services | SAS Techs"
        description="Explore all 14 web development and digital solution services offered by SAS Techs including Custom Websites, MERN Stack, React.js, Laravel, PHP, WordPress, E-commerce, UI/UX, and API Integration."
      />

      <section className="bg-gradient-to-b from-[#EAF4FC] to-white py-14 sm:py-18">
        <div className="section-container text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#08A9D5] shadow-sm">
            Our Capabilities
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-[#203B60] sm:text-5xl">
            Web Development &amp; Digital Services
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            End-to-end engineering, design, optimization, and maintenance tailored to help your business attract and convert more customers.
          </p>

          {/* Search & Category Filter */}
          <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search services (e.g., React, MERN, E-commerce, Laravel, SEO)..."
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
          {filteredServices.length === 0 ? (
            <div className="rounded-2xl border border-[#DCEAF7] bg-white p-12 text-center">
              <p className="text-base font-semibold text-[#203B60]">No matching services found.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-3 text-sm font-bold text-[#08A9D5] hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <div
                  key={service._id || service.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DCEAF7] bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glass"
                >
                  <div>
                    <Link to={`/services/${service.slug}`} className="block overflow-hidden bg-[#EAF4FC]">
                      <img
                        src={resolveMediaUrl(service.imageUrl) || '/images/services/custom-web.svg'}
                        alt={service.title}
                        loading="lazy"
                        className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#08A9D5]">
                          <IconResolver name={service.iconName} className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-[#F5F8FC] px-3 py-1 text-[11px] font-semibold text-[#203B60]/75">
                          {service.category}
                        </span>
                      </div>

                      <Link to={`/services/${service.slug}`}>
                        <h2 className="mt-4 text-xl font-bold text-[#203B60] group-hover:text-[#08A9D5] transition-colors">
                          {service.title}
                        </h2>
                      </Link>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#08A9D5] hover:underline"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiryModal({
                          formType: 'service_enquiry',
                          defaultService: service.title,
                          title: `Get a Quote — ${service.title}`,
                        })
                      }
                      className="btn-cyan px-4 py-2 text-xs"
                    >
                      Get a Quote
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

