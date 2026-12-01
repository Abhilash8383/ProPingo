"use client";

import { useState } from "react";
const campaigns = [
  { name: "Weekend sale", sent: "2,400", delivered: 88, read: 62, replied: 13 },
  { name: "Order updates", sent: "1,850", delivered: 96, read: 78, replied: 21 },
  { name: "Payment reminders", sent: "960", delivered: 92, read: 69, replied: 18 },
];

export function CampaignDemo() {
  const [active, setActive] = useState(0);
  const campaign = campaigns[active];
  return (
    <div className="container campaign-grid">
      <div>
        <p className="eyebrow">Campaign management</p>
        <h2>See how every message performs.</h2>
        <p className="section-lead">Choose a campaign and track delivered, read and replied rates for each customer audience.</p>
        <div className="campaign-tabs" role="group" aria-label="Sample campaigns">
          {campaigns.map((item, index) => (
            <button type="button" aria-pressed={active === index} aria-controls="campaign-report" key={item.name} onClick={() => setActive(index)}>
              {item.name}
            </button>
          ))}
        </div>
      </div>
      <div className="campaign-report" id="campaign-report">
        <p className="sr-only" aria-live="polite">
          {campaign.name}, {campaign.sent} sent. {campaign.delivered}% delivered, {campaign.read}% read, {campaign.replied}% replied.
        </p>
        <div className="report-header"><b>{campaign.name}</b><span>{campaign.sent} sent</span></div>
        {[
          ["Delivered", campaign.delivered],
          ["Read", campaign.read],
          ["Replied", campaign.replied],
        ].map(([label, value]) => (
          <div className="metric" key={label}>
            <div><span>{label}</span><strong>{value}%</strong></div>
            <div className="metric-track" aria-hidden="true"><i style={{ width: `${value}%` }} /></div>
          </div>
        ))}
        <p className="demo-note">Illustrative demo data</p>
      </div>
    </div>
  );
}
