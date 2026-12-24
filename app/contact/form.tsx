"use client";

import { useState, type FormEvent } from "react";
import * as Select from "@radix-ui/react-select";
import { enquiryAddress, interests } from "./interests";
import { sendEnquiry } from "./send";

export default function Enquiry({configured, initialTopic}:{configured:boolean; initialTopic:string}) {
  const [status,setStatus] = useState("");
  const [topic,setTopic] = useState(initialTopic);

  const [topicError, setTopicError] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!configured) {
      const body = ["message","name","email","company","role"].map(k=>data.get(k)).filter(Boolean).join("\n\n");
      window.location.href = "mailto:" + enquiryAddress + "?subject=" + encodeURIComponent(topic) + "&body=" + encodeURIComponent(body);
      setStatus("draft");
      return;
    }
    setStatus("pending");
    try {
      const result = await sendEnquiry(data);
      if (result === "sent") {
        form.reset();
        setTopic("");
      }
      setStatus(result);
    } catch {
      setStatus("unavailable");
    }
  }

  return <form onSubmit={submit} className="enquiry-form" onChange={()=>{if(status!=="pending") setStatus("")}}>
    <fieldset disabled={status==="pending"} className="grid sm:grid-cols-2 gap-5">
      <label>Full name *<input required name="name" autoComplete="name" maxLength={120} pattern=".*\S.*"/></label>
      <label>Email address *<input required name="email" autoComplete="email" type="email" maxLength={254} pattern=".+@.+\..+"/></label>
      <label>Organisation<input name="company" autoComplete="organization" maxLength={150}/></label>
      <label>Designation<input name="role" autoComplete="organization-title" maxLength={120}/></label>
      <div className="sm:col-span-2" onInvalidCapture={event => {
        event.preventDefault();
        setTopicError(true);
        event.currentTarget.querySelector<HTMLButtonElement>("#topic")?.focus();
      }}>
        <label htmlFor="topic">Partnership interest *</label>
        <Select.Root required name="topic" value={topic} disabled={status==="pending"}
          onValueChange={value => { setTopic(value); setTopicError(false); }}>
          <Select.Trigger id="topic" className="topic-trigger" aria-invalid={topicError}
            aria-describedby={topicError ? "topic-error" : undefined}>
            <Select.Value placeholder="Choose an interest"/>
            <Select.Icon asChild>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content className="topic-menu" position="popper" sideOffset={6} collisionPadding={12}>
              <Select.Viewport className="topic-options">
                {interests.map(interest => (
                  <Select.Item className="topic-option" key={interest} value={interest}>
                    <Select.ItemText>{interest}</Select.ItemText>
                    <Select.ItemIndicator>✓</Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
        {topicError && <p id="topic-error" role="alert" className="mt-2 text-sm text-red-800">Choose a partnership interest.</p>}
      </div>
      <label className="sm:col-span-2">Message *
        <textarea name="message" rows={5} required maxLength={2000} placeholder="What would you like to explore together?"/>
      </label>
      <input name="website" hidden tabIndex={-1} autoComplete="off"/>
      <div className="sm:col-span-2">
        {!configured && <p className="mb-4 text-sm">Review and send your enquiry in your email app.</p>}
        <button className="button dark" type="submit">{status==="pending"?"Sending…":configured?"Submit enquiry":"Continue to email"} <span>↗</span></button>
      </div>
    </fieldset>
    <div role="status" className="mt-3 text-sm">
      {status==="sent" && "Thank you. Your enquiry has been submitted."}
      {status==="invalid" && "Please check your name, email, interest and message."}
      {status==="limited" && "Too many attempts. Please try again in 10 minutes."}
      {status==="draft" && `Send the draft in your email app. If it didn’t open, email ${enquiryAddress} directly.`}
      {status==="unavailable" && `We couldn’t submit your enquiry. Please email ${enquiryAddress} directly.`}
    </div>
  </form>;
}
