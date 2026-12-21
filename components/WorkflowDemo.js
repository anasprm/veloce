"use client";

import { useState } from "react";
import { useLocale } from "./LocaleProvider";

const stages = [
  {
    label: "Enquiry received",
    detail: "A customer sends a request through a website form.",
    status: "Captured",
    content: "I’m looking for a new website for my consulting practice. Could you share what the process involves?",
    source: "WEBSITE FORM",
  },
  {
    label: "Request categorised",
    detail: "The request is grouped so the right person can review it.",
    status: "Categorised",
    content: "Topic: Website project\nIntent: New project enquiry\nPriority: Standard",
    source: "REQUEST SUMMARY",
  },
  {
    label: "Lead record created",
    detail: "The enquiry is organised for a team member to follow up.",
    status: "Needs review",
    content: "Source: Website\nOwner: To be assigned\nNext step: Review request",
    source: "LEAD RECORD",
  },
  {
    label: "Reply prepared",
    detail: "A team member can review a suggested reply before sending.",
    status: "Draft only",
    content: "Thanks for getting in touch. We’d be happy to learn more about your website project and the goals you have in mind.",
    source: "RESPONSE DRAFT",
  },
];

export default function WorkflowDemo() {
  const [activeStage, setActiveStage] = useState(0);
  const { t } = useLocale();
  const stage = stages[activeStage];
  const isLastStage = activeStage === stages.length - 1;

  function advanceStage() {
    setActiveStage((current) => (current + 1) % stages.length);
  }

  return (
    <section className="section workflow-section">
      <div className="wrap workflow-layout">
        <div className="workflow-copy">
          <p className="eyebrow">{t("A small example / Interactive workflow")}</p>
          <h2>{t("From enquiry to a clear next step.")}</h2>
          <p className="intro-copy">{t("A simple illustration of how a business could organise incoming requests. Choose a step to see what the team might review.")}</p>
          <div className="workflow-steps"           aria-label={t("Example workflow steps")}>
            {stages.map((item, index) => (
              <button
                aria-pressed={activeStage === index}
                className={`workflow-step${activeStage === index ? " is-active" : ""}`}
                key={item.label}
                onClick={() => setActiveStage(index)}
                type="button"
              >
                <span>0{index + 1}</span>{t(item.label)}<i aria-hidden="true">↗</i>
              </button>
            ))}
          </div>
        </div>
        <div className="workflow-demo-panel">
          <div className="workflow-panel-head"><span>{t("ENQUIRY FLOW / SAMPLE")}</span><span className="demo-badge">{t("DEMONSTRATION")}</span></div>
          <div className="workflow-panel-body">
            <div className="workflow-incoming">
              <div className="workflow-incoming-top"><span className="workflow-avatar">E</span><div><b>{t("Example service request")}</b><small>{t("Received just now · Website")}</small></div></div>
              <p>“{t("I need a new website for my consulting practice. Could you share what the process involves?")}”</p>
              <span className="workflow-tag">{t("SAMPLE ENQUIRY")}</span>
            </div>
            <div className="workflow-arrow" aria-hidden="true">↓</div>
            <div className="workflow-active-card" aria-live="polite">
              <div className="workflow-active-top"><span>{t(stage.source)}</span><b>{t(stage.status)}</b></div>
              <h3>{t(stage.label)}</h3>
              <p>{t(stage.detail)}</p>
              <pre>{t(stage.content)}</pre>
            </div>
          </div>
          <div className="workflow-panel-foot">
            <span>{t("Example only. No message is sent and no external service is connected.")}</span>
            <button type="button" className="workflow-next" onClick={advanceStage}>{t(isLastStage ? "Restart example" : "Next step")} <span aria-hidden="true">→</span></button>
          </div>
        </div>
      </div>
    </section>
  );
}
