import Footer from "./footer";
import Header from "./header";
import { legalName, pages } from "./site";
import { StructuredData } from "./structured-data";

export default function LegalPage({path, children}: {
  path: "/terms" | "/privacy";
  children: React.ReactNode;
}) {
  return <main id="home">
    <StructuredData path={path}/>
    <Header/>
    <div className="policy-heading">
      <p className="label">{legalName}</p>
      <h1>{pages[path].title.split(" — ")[0]}</h1>
      <p>Effective and last updated 1 November 2026 · Version 1.1</p>
    </div>
    <article className="shell policy">{children}</article>
    <Footer/>
  </main>;
}
