import Footer from "./footer";
import Header from "./header";
import {Cube,Figure,Landscape} from "./art";

import { legalName, pageMetadata } from "./site";
import { StructuredData } from "./structured-data";

export const metadata = pageMetadata("/");

const questions = [
  ["What does Infinitica do?", "Infinitica is an independent AI engineering and research company based in India. We study how machines learn and make decisions, then build software to test those ideas in practice."],
  ["What are your research interests?", "Our interests include machine learning, generative AI, autonomous agents, multimodal systems, reasoning and planning, and AI safety and evaluation."],
  ["How do research and engineering work together?", "Consider an AI agent that receives an incomplete instruction. Research asks when the agent should request clarification. Engineering turns that question into a test, records what the agent does and checks whether a change helps."],
  ["Where is Infinitica based?", <>Our head office is in Bengaluru, Karnataka. Our registered office and branch office are in Salem, Tamil Nadu. <a href="/contact#offices">View addresses and maps</a>.</>],
  ["Can universities and companies collaborate with Infinitica?", <>Yes. We welcome research proposals from universities and independent researchers, and technology or strategic partnerships with companies. <a href="/contact#enquiry">Tell us about the question you want to explore</a> and what you’d like each partner to contribute.</>],
  ["What is Infinitica’s registered company name?", <>Our registered name is {legalName}. You can reach us at <a href="mailto:hello@infinitica.com">hello@infinitica.com</a>.</>],
] as const;

const pillars = [
  ["AI research","We study how models learn, reason and respond when the information they receive is incomplete."],
  ["AI engineering","We connect models to data and tools, then test how the whole system responds to missing inputs, conflicting instructions and unexpected results."],
  ["Product development","We start with a task people find difficult, prototype a way to make it easier and test the idea with the people who would use it."],
];

const research = [
  ["Machine learning & deep learning","How can a model recognise a pattern it has seen only a handful of times? We’re interested in how learning carries over to unfamiliar situations."],
  ["Generative AI","How can we give people finer control over what a model creates, from the tone of a paragraph to the details it must preserve in a revision?"],
  ["Agentic intelligence","When should an agent act, pause or ask for help? We explore how to give software useful autonomy while keeping people in control."],
  ["Multimodal intelligence","How can a system reconcile what it reads, sees and hears when those signals disagree?"],
  ["Reasoning & planning","What helps a model revise a plan when a step fails? We’re interested in how systems track progress and recover from mistakes."],
  ["AI safety & evaluation","How can we find the rare failures that averages conceal? We look at ways to test behaviour under changing conditions."],
];

const values = [
  ["Research-led","Start with a question we can test."],
  ["Engineering-first","Build early to find out where an idea breaks."],
  ["Human-centred","Let the people who will use a system shape its design."],
  ["Long-term thinking","Design for the person who will maintain it years from now."],
];

export default function Home(){
  return <main id="home">
    <StructuredData path="/"/>
    <Header/>
    <section className="hero">
      <Landscape/>
      <div className="intro">
        <div className="ornament"><Cube/></div>
        <p className="label">AI Engineering &amp; Research</p>
        <h1>Engineering the future <br/>of <em>intelligence.</em></h1>
        <p className="lead">Infinitica is an independent AI engineering and research company based in India. We explore how machines learn, reason and act.</p>
        <div className="actions">
          <a className="button dark" href="#research">Explore our research <span>↓</span></a>
          <a className="button light" href="/contact">Partner with us <span>↗</span></a>
        </div>
      </div>
    </section>
    <section className="mission shell text-center" id="mission">
      <p className="label">Our mission</p>
      <h2>Intelligence is still<br/> an <em>open question.</em></h2>
      <p className="lead">Can a machine learn from a few examples? Can it recognise when it needs help? Our mission is to make AI dependable when information is scarce or instructions are unclear.</p>
    </section>
    <section className="shell block-section" id="engineering">
      <p className="label">What we do</p>
      <h2>From research to <em>practice.</em></h2>
      <div className="grid md:grid-cols-3 gap-8">
        {pillars.map(([title,body],i)=><article key={title}>
          <div className="art"><Figure index={i}/></div>
          <h3>{title}</h3><p>{body}</p>
        </article>)}
      </div>
    </section>
    <section id="research" className="research">
      <div className="shell split">
        <div><p className="label">Research interests</p>
          <h2>Questions we’re<br/><em>exploring.</em></h2></div>
        <div>{research.map(([title,body],i)=>
          <details name="topic" key={title} open={i===0}>
            <summary>{title}</summary><p>{body}</p>
          </details>)}</div>
      </div>
    </section>
    <section className="shell block-section">
      <p className="label">Our philosophy</p><h2>How we think. <em>How we build.</em></h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {values.map(([title,body],i)=><article className="value" key={title}>
          <small>0{i+1}</small><h3>{title}</h3><p>{body}</p></article>)}
      </div>
    </section>
    <section className="shell split about" id="about">
      <div><p className="label">About Infinitica</p><h2>A company built<br/>on <em>curiosity.</em></h2></div>
      <p>Based in Bengaluru and Salem, India, we bring research and engineering together. A mistake in a prototype can lead to a new research question. An experiment can change how we design the next version.</p>
    </section>
    <section className="shell split" id="faq">
      <div><p className="label">FAQ</p>
        <h2>Frequently asked<br/> <em>questions.</em></h2></div>
      <div>{questions.map(([question,answer],i)=>
        <details name="faq" key={question} open={i===0}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}</div>
    </section>
    <section id="contact" className="contact text-center">
      <div className="ornament"><Cube/></div>
      <h2>Let’s advance <em>intelligence together.</em></h2>
      <p>Explore research, technology and strategic partnerships with Infinitica.</p>
      <a className="button dark" href="/contact">Partner with us <span>↗</span></a>
      <div className="mt-5 text-sm"><a className="hover:underline" href="mailto:hello@infinitica.com">hello@infinitica.com</a></div>
    </section>
    <Footer/>
  </main>;
}
