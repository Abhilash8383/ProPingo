import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/faqs";

export function Faq({ standalone = false }: { standalone?: boolean }) {
  return (
    <div className={standalone ? "faq-list" : "container faq-grid"}>
      {!standalone && (
        <div>
          <p className="eyebrow">FAQ</p>
          <h2>Questions, answered.</h2>
        </div>
      )}
      {standalone ? <FaqItems group="page-faq" /> : <div className="faq-list"><FaqItems group="home-faq" /></div>}
    </div>
  );
}

function FaqItems({ group }: { group: string }) {
  return faqs.map(([question, answer], index) => (
    <details className="faq-item" key={question} name={group} open={index === 0}>
      <summary>
        {question}
        <ChevronDown size={20} aria-hidden="true" />
      </summary>
      <p>{answer}</p>
    </details>
  ));
}
