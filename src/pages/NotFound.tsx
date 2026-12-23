import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import PageSEO from "@/seo/PageSEO";
import { PAGE_SEO } from "@/seo/seo.config";
import { tr } from "@/i18n";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <PageSEO
        title={PAGE_SEO.notFound.title}
        description={PAGE_SEO.notFound.description}
        noindex={true}
      />
      <div className="flex min-h-[60vh] items-center justify-center bg-muted">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">404</h1>
          <p className="mb-4 text-xl text-muted-foreground">{tr("Oops! Page not found")}</p>
          <Link to="/" className="text-primary underline hover:text-primary/90">
            {tr("Return to Home")}
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;

