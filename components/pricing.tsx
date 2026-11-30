import { appUrl, plans } from "@/lib/config";
import { NotificationLink } from "@/components/notifications";

export function Pricing() {
  return (
    <div className="container">
      <div className="section-heading">
        <p className="eyebrow">Pricing</p>
        <h2>Simple monthly plans.</h2>
        <p className="section-lead">Every plan is billed monthly. Meta messaging charges are separate.</p>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <article className={plan.recommended ? "plan recommended" : "plan"} key={plan.name}>
            {plan.recommended && <span className="plan-badge">Recommended</span>}
            <h3>{plan.name}</h3>
            <p className="plan-description">{plan.description}</p>
            <div className="plan-price">{plan.price}<small>/ month</small></div>
            <span className="billed">Billed monthly</span>
            <NotificationLink className="button plan-button" href={appUrl} message={`Opening Propingo to start ${plan.name}`} delay>Get started</NotificationLink>
            <p className="included">{plan.recommended ? "Everything in Launch, plus" : plan.name === "Advance" ? "Everything in Scale, plus" : "Includes"}</p>
            <ul>
              {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <p className="pricing-note">Plan fees and Meta messaging charges are separate. Message charges depend on the Meta category and destination.</p>
    </div>
  );
}
