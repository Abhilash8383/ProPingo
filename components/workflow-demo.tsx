"use client";

import { useState } from "react";
import { useToast } from "@/components/notifications";

const nodes = [
  ["Customer message", "A customer asks about a product"],
  ["Chatbot response", "Propingo sends the available choices"],
  ["Customer option", "The customer selects a product category"],
  ["Automated reply", "Relevant product details are shared"],
  ["Human handover", "A team agent receives the conversation"],
];

export function WorkflowDemo() {
  const [active, setActive] = useState(2);
  const notify = useToast();
  return (
    <div className="container workflow-grid">
      <div>
        <p className="eyebrow">Chatbot and automation</p>
        <h2>Automate the routine. Keep people for the important part.</h2>
        <p className="section-lead">Build clear chatbot flows and hand a conversation to a person when a decision needs human context.</p>
      </div>
      <div className="workflow">
        <div className="workflow-node-list">
          {nodes.map(([title, copy], index) => (
            <button type="button" className={active === index ? "workflow-node active" : "workflow-node"} key={title} onClick={() => { setActive(index); notify(`${title} step selected`); }}>
              <span>{index + 1}</span>
              <div><b>{title}</b><small>{copy}</small></div>
            </button>
          ))}
        </div>
        <div className="workflow-chat">
          <div className="chat-top"><span className="online-dot" /> Customer support</div>
          <div className="mini-message in">I need help choosing a plan.</div>
          <div className="mini-message out">Which team size should I help you plan for?</div>
          <div className="choice-row"><span>1–5 people</span><span>6–15 people</span></div>
        </div>
      </div>
    </div>
  );
}
