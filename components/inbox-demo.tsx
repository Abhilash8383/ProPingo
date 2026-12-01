"use client";

import { useState } from "react";
import { CheckCheck } from "lucide-react";
const conversations = [
  {
    name: "Priya Shah",
    preview: "Can I change the delivery address?",
    time: "10:43",
    initials: "PS",
    messages: [
      ["in", "Hi! My order was shipped today, but I need to change the address."],
      ["out", "Hi Priya, I can help with that. Please share the new address."],
      ["in", "Can I change the delivery address?"],
    ],
  },
  {
    name: "Rohan Mehta",
    preview: "Which size is available?",
    time: "10:38",
    initials: "RM",
    messages: [
      ["in", "Is the linen shirt available in medium?"],
      ["out", "Yes, the medium size is in stock."],
    ],
  },
  {
    name: "Aditi Rao",
    preview: "Payment completed",
    time: "10:31",
    initials: "AR",
    messages: [
      ["out", "Your payment reminder is due in 2 days."],
      ["in", "Payment completed. Please confirm."],
    ],
  },
];

export function InboxDemo() {
  const [active, setActive] = useState(0);
  const [sent, setSent] = useState(false);
  const conversation = conversations[active];
  return (
    <div className="inbox-demo" role="region" aria-label="Interactive Propingo inbox demo">
      <div className="demo-toolbar">
        <span>Team inbox</span>
        <span className="demo-status">Interactive demo</span>
      </div>
      <div className="inbox-grid">
        <div className="conversation-list" role="group" aria-label="Sample conversations">
          {conversations.map((item, index) => (
            <button type="button" key={item.name} aria-pressed={index === active} aria-controls="demo-chat" className={index === active ? "conversation active" : "conversation"} onClick={() => { setActive(index); setSent(false); }}>
              <span className="avatar" aria-hidden="true">{item.initials}</span>
              <span className="conversation-copy"><b>{item.name}</b><small>{item.preview}</small></span>
              <time>{item.time}</time>
            </button>
          ))}
        </div>
        <div className="chat-panel" id="demo-chat">
          <div className="chat-header">
            <span className="avatar" aria-hidden="true">{conversation.initials}</span>
            <div><b>{conversation.name}</b><small>Customer</small></div>
          </div>
          <div className="chat-messages" aria-live="polite">
            {conversation.messages.map(([direction, text], index) => (
              <div className={`chat-message ${direction} demo-message`} key={text + index}>
                {text}
                {direction === "out" && <small>10:{41 + index} <CheckCheck size={12} /></small>}
              </div>
            ))}
            {sent && <div className="chat-message out demo-message">Thanks, I’ll update that for you.<small>10:44 <CheckCheck size={12} /></small></div>}
          </div>
          <div className="chat-compose">
            <button type="button" aria-disabled={sent} onClick={() => setSent(true)}>
              {sent ? "Sample reply sent" : "Send sample reply"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
