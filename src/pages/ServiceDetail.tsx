import Layout from "@/components/layout/Layout";
import { useParams, Link } from "react-router-dom";
import { services } from "@/data/services";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import PageSEO from "@/seo/PageSEO";
import { SITE_NAME, SITE_URL, localTitle, localDescription } from "@/seo/seo.config";
import Breadcrumbs from "@/seo/Breadcrumbs";
import { JsonLd, serviceSchema } from "@/seo/JsonLd";
import { tr } from "@/i18n";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <Layout>
        <PageSEO title={`${tr("Service not found")} | ${SITE_NAME}`} description={tr("Service not found.")} noindex={true} />
        <div className="container-narrow section-padding text-center">
          <h1 className="text-2xl font-bold text-foreground">{tr("Service not found")}</h1>
          <Link to="/what-we-do" className="text-primary mt-4 inline-block">{tr("Back to services")}</Link>
        </div>
      </Layout>
    );
  }

  const currentIndex = services.findIndex((s) => s.slug === slug);
  const nextService = services[(currentIndex + 1) % services.length];

  return (
    <Layout>
      <PageSEO
        title={localTitle(`${service.title} Services`)}
        description={localDescription(service.shortDesc || `${service.title} services from TPI, an environmental consultancy and engineering firm serving Nigeria and Africa since 1992.`)}
        keywords={`${service.title} Nigeria, environmental consultancy services, TPI Nigeria`}
        canonicalPath={`/what-we-do/${service.slug}`}
      />
      <Breadcrumbs
        items={[
          { label: tr("What We Do"), path: '/what-we-do' },
          { label: service.title, path: `/what-we-do/${service.slug}` },
        ]}
      />
      <JsonLd
        data={serviceSchema(
          service.title,
          service.shortDesc,
          `${SITE_URL}/what-we-do/${service.slug}`
        )}
      />
      {/* Hero */}
      <section className="navy-gradient">
        <div className="container-narrow section-padding">
          <Link to="/what-we-do" className="inline-flex items-center gap-1 text-sm text-silver hover:text-primary-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> {tr("All Services")}
          </Link>
          <div className="flex items-start gap-6">
            <service.icon className="w-12 h-12 text-silver shrink-0 mt-1" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">{service.title}</h1>
              <p className="text-lg text-silver leading-relaxed max-w-3xl">{service.shortDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      {service.subServices && service.subServices.length > 0 && (
        <section className="bg-card">
          <div className="container-narrow section-padding">
            <h2 className="text-2xl font-bold text-foreground mb-8">{tr("Sub-Services")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.subServices.map((sub) => (
                <div key={sub.slug} className="flex items-start gap-3 p-5 rounded-lg bg-mist border border-border">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground font-medium">{sub.title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next Service + CTA */}
      <section className="bg-mist">
        <div className="container-narrow section-padding">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 bg-card rounded-lg border border-border">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{tr("Next Service")}</p>
              <h3 className="text-xl font-bold text-foreground">{nextService.title}</h3>
            </div>
            <Link to={`/what-we-do/${nextService.slug}`} className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
              {tr("Explore")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetail;
