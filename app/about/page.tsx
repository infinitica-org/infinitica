import Footer from "../footer";
import Header from "../header";
import { Skyline } from "../contact/illustrations";
import { Closing, PageHero } from "../sections";
import { legalName, pageMetadata } from "../site";
import { StructuredData } from "../structured-data";
import { values } from "../values";

export const metadata = pageMetadata("/about");

export default function About() {
  return <main id="home">
    <StructuredData path="/about"/>
    <Header/>
    <PageHero section="about" label="About Infinitica" title={<>A company built on <em>curiosity.</em></>}
      lead="Infinitica is an independent AI engineering and research company based in Bengaluru and Salem, India.">
      <a className="button dark" href="#story">Read our story <span>↓</span></a>
      <a className="button light" href="/contact">Partner with us <span>↗</span></a>
    </PageHero>
    <section className="shell story" id="story">
      <h2>We started by building <em>for others.</em></h2>
      <div>
        <p>Before Infinitica, there was a consulting company that built technology for other people. Over the years, that work kept leading to research questions, and the wish to pursue them grew into Infinitica.</p>
        <p>There was frustration in it too. We believe intelligence should be researched and owned, not only used, and that everyone should have access to it.</p>
        <p>So research comes first here. It gives engineering its meaning.</p>
        <p>Our roots are in Salem, a smaller city in southern India, outside the country’s big technology hubs, where many young people are passionate about building technology companies.</p>
        <p>Our long-term aim is to build sovereign AI: intelligence researched, built and owned in India, and useful to people everywhere. We want that work to open up new research and make complex things simpler.</p>
      </div>
    </section>
    <section className="shell statement" id="mission">
      <h2>Our mission is to make AI dependable when information is scarce or <em>instructions are unclear.</em></h2>
      <div>
        <p>Research and engineering sit together here because each one corrects the other. A mistake in a prototype can lead to a new research question. An experiment can change how we design the next version.</p>
        <p>Read more about <a href="/research">our research</a>, <a href="/engineering">how we engineer systems</a> and <a href="/engineering#product">how we develop products</a>.</p>
      </div>
    </section>
    <section className="research">
      <div className="shell block-section">
        <h2>How we think. <em>How we build.</em></h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map(([title,body])=><article className="value" key={title}><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </div>
    </section>
    <section className="shell split presence">
      <div className="art"><Skyline index={1}/></div>
      <div>
        <h2>Rooted <em>in India.</em></h2>
        <dl className="checks">
          <div><dt>Head office</dt><dd>Bengaluru, Karnataka</dd></div>
          <div><dt>Registered and branch offices</dt><dd>Salem, Tamil Nadu</dd></div>
        </dl>
        <a className="text-link" href="/contact#offices">View addresses and maps</a>
      </div>
    </section>
    <section className="shell split">
      <h2>Company <em>details.</em></h2>
      <dl className="checks">
        <div><dt>Registered name</dt><dd>{legalName}</dd></div>
        <div><dt>Registered office</dt><dd>No. 3/55, Christ Home, Kattur, Sarkar Kollapatti, Salem – 636030, Tamil Nadu, India</dd></div>
        <div><dt>Email</dt><dd><a href="mailto:hello@infinitica.com">hello@infinitica.com</a></dd></div>
      </dl>
    </section>
    <Closing title={<>Let’s advance <em>intelligence together.</em></>}
      body="Explore research, technology and strategic partnerships with Infinitica."/>
    <Footer/>
  </main>;
}
