import Footer from "../footer";
import Header from "../header";
import { Closing, PageHero } from "../sections";
import { pageMetadata } from "../site";
import { StructuredData } from "../structured-data";

export const metadata = pageMetadata("/research");

const areas = [
  {
    id: "machine-learning", title: "Machine learning & deep learning",
    focus: "Learning efficiency, adaptability and generalisation",
    body: "People can often recognise something new after seeing it once or twice. Models usually need far more. We’re interested in what lets learning carry over from familiar data to situations a model hasn’t met.",
    questions: ["How few examples does a model need before its answers become reliable?", "Which parts of what it learned transfer to a new task, and which get in the way?", "Can a model tell when an input is unlike anything it was trained on?"],
  },
  {
    id: "generative-ai", title: "Generative AI",
    focus: "Controllable generation and model behaviour",
    body: "Generating a paragraph is easy. Changing its tone without changing its facts is harder. We look at control: how a person can say what should change, what must stay and how closely to follow the original.",
    questions: ["How can a revision preserve names, numbers and commitments exactly?", "What kinds of instruction give people finer control than a longer prompt?", "How should a model show which parts of a draft it is unsure about?"],
  },
  {
    id: "agents", title: "Agentic intelligence",
    focus: "Autonomous decision-making and tool use",
    body: "An agent that asks about everything is tiring to use. One that never asks is risky. We explore where the line sits, and how it should move with the cost of being wrong.",
    questions: ["When should an agent act, pause or ask for help?", "How can a person review a long series of actions without repeating the work?", "Which actions should always need approval?"],
  },
  {
    id: "multimodal", title: "Multimodal intelligence",
    focus: "Understanding language, vision and audio",
    body: "A caption can contradict its photograph, and a voice can contradict its words. We study how a system should weigh what it reads, sees and hears when those signals disagree.",
    questions: ["How does a model decide which signal to trust?", "Can it point out a conflict instead of quietly choosing a side?", "What happens to its answer when one input is missing or damaged?"],
  },
  {
    id: "reasoning", title: "Reasoning & planning",
    focus: "Complex problem-solving and decision-making",
    body: "Plans meet the world and break. We’re interested in how a system keeps track of what it has finished, notices that a step has failed and changes course without starting again.",
    questions: ["What does a model need to remember to recover from a failed step?", "When is revising a plan better than replacing it?", "How can we check the reasoning as well as the final answer?"],
  },
  {
    id: "safety", title: "AI safety & evaluation",
    focus: "Reliability, robustness and responsible deployment",
    body: "A high average score can hide the one case that matters. We look for ways to test behaviour as conditions change, and to find rare failures before the people using a system do.",
    questions: ["Which failures disappear when results are averaged?", "How much does behaviour shift when a question is reworded?", "What evidence should be required before a system is given more autonomy?"],
  },
];

const method = [
  ["Ask", "Write the question so that an experiment could prove us wrong."],
  ["Test", "Build the smallest experiment that can separate one explanation from another."],
  ["Examine", "Read the individual failures as well as the overall score."],
  ["Apply", "Take what holds up into a working system, and bring new questions back."],
];

export default function Research() {
  return <main id="home">
    <StructuredData path="/research"/>
    <Header/>
    <PageHero section="research" label="Research" title={<>Start with a <em>better question.</em></>}
      lead="We study how machines learn, reason and respond when information is scarce or instructions are unclear.">
      <a className="button dark" href="#areas">See our research areas <span>↓</span></a>
      <a className="button light" href="/contact?interest=research#enquiry">Propose a collaboration <span>↗</span></a>
    </PageHero>
    <section className="shell answer">
      <h2>What does Infinitica <em>research?</em></h2>
      <p>Infinitica’s research interests are machine learning, generative AI, autonomous agents, multimodal intelligence, reasoning and planning, and AI safety and evaluation. The question that connects them is how to make AI dependable when information is scarce or instructions are unclear.</p>
    </section>
    <section className="shell topics" id="areas">
      <nav className="topic-index" aria-label="Research areas">
        {areas.map(({id,title})=><a key={id} href={"#"+id}>{title}</a>)}
      </nav>
      <div>
        {areas.map(({id,title,focus,body,questions})=><article className="topic" id={id} key={id}>
          <h2>{title}</h2>
          <p className="focus">{focus}</p>
          <p>{body}</p>
          <h3>Questions we’re exploring</h3>
          <ul>{questions.map(question=><li key={question}>{question}</li>)}</ul>
        </article>)}
      </div>
    </section>
    <section className="research">
      <div className="shell block-section">
        <h2>How we <em>study a question.</em></h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {method.map(([title,body],i)=><li className="value" key={title}>
            <small>Step {i+1}</small><h3>{title}</h3><p>{body}</p></li>)}
        </ol>
      </div>
    </section>
    <Closing title={<>Have a question <em>worth testing?</em></>}
      body="We welcome research proposals from universities, independent researchers and companies."
      action="Propose a collaboration" href="/contact?interest=research#enquiry"/>
    <Footer/>
  </main>;
}
