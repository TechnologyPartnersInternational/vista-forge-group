import { services } from "@/data/services";
import Layout from "@/components/layout/Layout";
import ServiceHero from "@/components/service/ServiceHero";
import SubServiceSection from "@/components/service/SubServiceSection";
import HowWeWork from "@/components/HowWeWork";
import CtaBand from "@/components/CtaBand";
import { motion } from "framer-motion";
import PageSEO from "@/seo/PageSEO";
import { PAGE_SEO, SITE_URL } from "@/seo/seo.config";
import Breadcrumbs from "@/seo/Breadcrumbs";
import { JsonLd, serviceSchema } from "@/seo/JsonLd";
import { tr } from "@/i18n";

const service = services.find(s => s.slug === "engineering");

const EngineeringDetail = () => {
  const seo = PAGE_SEO.engineering;

  return (
    <Layout>
      <PageSEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonicalPath={seo.canonicalPath}
      />
      <Breadcrumbs
        items={[
          { label: tr("What We Do"), path: '/what-we-do' },
          { label: tr("Engineering"), path: '/what-we-do/engineering' },
        ]}
      />
      <JsonLd
        data={serviceSchema(
          tr("Engineering, EPC & Asset Integrity"),
          seo.description,
          `${SITE_URL}/what-we-do/engineering`
        )}
      />

      <ServiceHero 
        title={service?.title || tr("Engineering")}
        description={service?.shortDesc || ""}
        image={service?.subServices[0]?.image || ""}
      />

      {/* Overview */}
      <section className="bg-mist py-24 relative overflow-hidden">
        <div className="px-4 md:px-12">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-4 block">{tr("Asset Integrity")}</span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">{tr("Engineering excellence for the infrastructure of tomorrow.")}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {tr("Our engineering team delivers multidisciplinary design, procurement, and asset integrity solutions, ensuring the safety and performance of complex industrial and infrastructure assets.")}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sub-services */}
      {service?.subServices.map((sub, index) => (
        <SubServiceSection 
          key={sub.id} 
          subService={sub} 
          serviceSlug="engineering"
          index={index} 
        />
      ))}

      {/* How We Work */}
      <HowWeWork />

      {/* CTA */}
      <CtaBand />
    </Layout>
  );
};

export default EngineeringDetail;
