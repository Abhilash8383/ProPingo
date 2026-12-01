"use client";

import { useState } from "react";

const nodes = [
  ["Customer message", "A customer asks for help choosing a plan.", "I need help choosing a plan.", "in"],
  ["Chatbot response", "Propingo asks about the customer’s team.", "How many people are on your team?", "out"],
  ["Customer option", "The customer picks a team size.", "6–15 people", "in"],
  ["Automated reply", "Propingo suggests a matching plan.", "Advance includes up to 15 team members.", "out"],
  ["Human handover", "An agent takes over to answer follow-up questions.", "Hi, I can help you compare plans and set up your team.", "out"],
];

export function WorkflowDemo() {
  const [active, setActive] = useState(2);

  return (
    <div className="container workflow-grid">
      <div>
        <p className="eyebrow">Chatbot and automation</p>
        <h2>Automate routine messages and hand off to your team.</h2>
        <p className="section-lead">Choose a step to see how a chatbot can answer questions and pass the conversation to an agent.</p>
      </div>
      <div className="workflow">
        <div className="workflow-node-list" role="group" aria-label="Sample workflow steps">
          {nodes.map(([title, copy], index) => (
            <button
              type="button"
              className="workflow-node"
              aria-pressed={active === index}
              aria-controls="workflow-chat"
              key={title}
              onClick={() => setActive(index)}
            >
              <span aria-hidden="true">{index + 1}</span>
              <span><b>{title}</b><small>{copy}</small></span>
            </button>
          ))}
        </div>
        <div className="workflow-chat" id="workflow-chat" aria-live="polite">
          <div className="chat-top"><span className="online-dot" /> {active === nodes.length - 1 ? "Support agent joined" : "Customer support"}</div>
          {nodes.slice(0, active + 1).map(([title, , message, direction]) => (
            <div className={`mini-message demo-message ${direction}`} key={title}>{message}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
