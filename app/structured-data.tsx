import { legalName, origin, pages, type PagePath } from "./site";

export function StructuredData({ path }: { path: PagePath }) {
  const url = origin + path;
  const organization = {
    "@type": "Organization", "@id": origin + "/#organization",
    name: "Infinitica", legalName, url: origin + "/",
    logo: origin + "/infinitica.png", email: "hello@infinitica.com",
    description: pages["/"].description,
    address: {
      "@type": "PostalAddress", streetAddress: "No. 3/55, Christ Home, Kattur, Sarkar Kollapatti",
      addressLocality: "Salem", addressRegion: "Tamil Nadu", postalCode: "636030", addressCountry: "IN",
    },
  };
  const website = {
    "@type": "WebSite", "@id": origin + "/#website", name: "Infinitica",
    url: origin + "/", publisher: { "@id": organization["@id"] },
  };
  const breadcrumb = {
    "@type": "BreadcrumbList", "@id": url + "#breadcrumbs",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
      { "@type": "ListItem", position: 2, name: pages[path].title.split(" — ")[0], item: url },
    ],
  };
  const page = {
    "@type": path === "/contact" ? "ContactPage" : path === "/about" ? "AboutPage" : "WebPage",
    "@id": url + "#webpage", url, name: pages[path].title,
    description: pages[path].description, isPartOf: { "@id": website["@id"] },
    ...(path !== "/" && {breadcrumb: {"@id": breadcrumb["@id"]}}),
  };
  const graph = [organization, website, page, ...(path === "/" ? [] : [breadcrumb])];
  const data = JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:data}}/>;
}
