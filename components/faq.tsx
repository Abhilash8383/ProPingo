"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useToast } from "@/components/notifications";

const faqs = [
  ["What is Propingo?", "Propingo is a WhatsApp Business API platform for shared customer conversations, approved message templates, campaigns, automation and contact management."],
  ["How does the WhatsApp Business API work?", "Propingo connects a business to the WhatsApp Business Platform through Meta's official messaging channel. Businesses use approved templates to start conversations and can continue within the applicable messaging window."],
  ["How do I connect my WhatsApp number?", "A WhatsApp Business number is connected through the Propingo dashboard. A number active on the regular WhatsApp app usually cannot remain active there at the same time."],
  ["Can I send bulk WhatsApp campaigns?", "Yes. Propingo supports broadcasts to selected audiences using approved WhatsApp templates. The available plan and contact limits apply."],
  ["Can multiple team members manage conversations?", "Yes. Shared inbox plans let teams work from one conversation workspace and assign chats to agents."],
  ["How does chatbot automation work?", "Automation can respond to customer choices, follow workflow conditions and route a chat to a human agent in the team inbox."],
  ["How does pricing work?", "Propingo charges a monthly platform subscription based on the selected plan. Meta messaging charges are separate and depend on message category and destination."],
];

export function Faq() {
  const [open, setOpen] = useState(0);
  const notify = useToast();
  return (
    <div className="container faq-grid">
      <div>
        <p className="eyebrow">FAQ</p>
        <h2>Questions, answered.</h2>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer], index) => (
          <div className="faq-item" key={question}>
            <button type="button" aria-expanded={open === index} onClick={() => { const next = open === index ? -1 : index; setOpen(next); notify(next === -1 ? "FAQ closed" : `${question} expanded`); }}>
              <span>{question}</span>
              <ChevronDown size={20} />
            </button>
            {open === index && <p>{answer}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
