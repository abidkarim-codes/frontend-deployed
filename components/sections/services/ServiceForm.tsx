"use client";

import React, { useState } from "react";
import { getFormByService } from "@/data/services/service-form";

interface ServicesFormProps {
  serviceSlug?: string;
}

export default function ServicesForm({ serviceSlug = "ai-agents" }: ServicesFormProps) {
  const heroData = getFormByService(serviceSlug);

  // Form states
  const [interest, setInterest] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(heroData?.heading || "");
  const [agreeMarketing, setAgreeMarketing] = useState(false);
  const [agreeSMS, setAgreeSMS] = useState(false);

  if (!heroData) return null;

  const { heading, testimonial } = heroData;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      interest,
      firstName,
      lastName,
      email,
      phone,
      message,
      agreeMarketing,
      agreeSMS,
    });
  };

  return (
    // Background updated to seamlessly match the custom multi-stop radial gradient
    <section id="booksus" className="w-full min-h-screen bg-purple-800 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-700 via-purple-800 to-purple-950 py-20 px-6 md:px-12 lg:px-20 flex items-center justify-center overflow-hidden font-sans">
      {/* Container max width slightly expanded for slightly broader layout flow */}
      <div className="max-w-[1480px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Content Column */}
        <div className="lg:col-span-6 flex flex-col justify-between h-full text-white space-y-14 lg:space-y-28">
          
          {/* Main Heading & Rating */}
          <div className="space-y-8">
            {/* Headline bumped a fraction from 56px to 60px max */}
            <h1 className="text-4xl md:text-5xl lg:text-[60px] font-bold tracking-tight leading-[1.1] font-syne">
              {heading}
            </h1>
            
            {/* Clutch Rating Badge */}
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#5B21B6] font-black text-xl shadow-sm">
                C
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1.5 font-bold text-base">
                  <span>4.9 / 5.0</span>
                  <span className="text-amber-400 flex tracking-tighter">★★★★★</span>
                </div>
                <p className="text-white/70 text-xs tracking-wide">reviews on clutch.co</p>
              </div>
            </div>
          </div>

          {/* Testimonial & Pagination Slider Element */}
          {testimonial && (
            <div className="space-y-8 max-w-[550px]">
              {/* Quote size scaled a tiny bit up from 17px to 18px */}
              <blockquote className="text-base md:text-[18px] font-normal leading-[1.6] text-white/90">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="flex items-center gap-4">
                {testimonial.image && (
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border border-white/20"
                  />
                )}
                <div>
                  {/* Metadata labels scaled cleanly */}
                  <h4 className="font-bold text-lg leading-tight">{testimonial.name}</h4>
                  <p className="text-sm md:text-[15px] text-white/75">
                    {testimonial.title}, {testimonial.company}
                  </p>
                </div>
              </div>

              {/* Slider Dots Indicator */}
              <div className="flex gap-2.5 pt-2">
                <span className="w-2 h-2 rounded-full bg-white/40" />
                <span className="w-6 h-2 rounded-full bg-white" />
                <span className="w-2 h-2 rounded-full bg-white/40" />
                <span className="w-2 h-2 rounded-full bg-white/40" />
              </div>
            </div>
          )}
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-6 w-full flex justify-end">
          {/* Form card width increased slightly from 580px to 620px for wider visual fields */}
          <div className="bg-white w-full max-w-[620px] rounded-sm p-8 md:p-12 shadow-2xl text-slate-800">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Service/Category Dropdown */}
              <div className="relative">
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  // Padding increased slightly for taller click targets
                  className="w-full bg-[#f1f5f9] border border-transparent rounded-[4px] px-5 py-4 text-base text-slate-600 outline-none appearance-none focus:bg-white focus:border-[#5B21B6] transition-all duration-200"
                >
                  <option value="" disabled hidden>How can we help you?</option>
                  <option value="ai-strategy">AI Strategy Development</option>
                  <option value="agent-deployment">Custom AI Agents Deploy</option>
                  <option value="workflow-automation">Workflow Automation</option>
                </select>
                <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400">
                  <span className="text-xs">▼</span>
                </div>
              </div>

              {/* First & Last Name row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name *"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full bg-[#f1f5f9] border border-transparent rounded-[4px] px-5 py-4 text-base text-slate-800 outline-none focus:bg-white focus:border-[#5B21B6] transition-all duration-200"
                />
                <input
                  type="text"
                  placeholder="Last Name *"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full bg-[#f1f5f9] border border-transparent rounded-[4px] px-5 py-4 text-base text-slate-800 outline-none focus:bg-white focus:border-[#5B21B6] transition-all duration-200"
                />
              </div>

              {/* Work Email */}
              <input
                type="email"
                placeholder="Work Email *"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#f1f5f9] border border-transparent rounded-[4px] px-5 py-4 text-base text-slate-800 outline-none focus:bg-white focus:border-[#5B21B6] transition-all duration-200"
              />

              {/* Phone Number */}
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#f1f5f9] border border-transparent rounded-[4px] px-5 py-4 text-base text-slate-800 outline-none focus:bg-white focus:border-[#5B21B6] transition-all duration-200"
              />

              {/* Dynamic Text Area */}
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#f1f5f9] border border-transparent rounded-[4px] px-5 py-4 text-base text-slate-800 outline-none resize-none focus:bg-white focus:border-[#5B21B6] transition-all duration-200"
              />

              {/* Opt-in Checkboxes */}
              <div className="space-y-3.5 pt-2 text-sm text-slate-600">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreeMarketing}
                    onChange={(e) => setAgreeMarketing(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#5B21B6] rounded"
                  />
                  <span className="leading-tight">I agree to receive marketing information and updates via email.</span>
                </label>
                
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreeSMS}
                    onChange={(e) => setAgreeSMS(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#5B21B6] rounded"
                  />
                  <span className="leading-tight">
                    I agree to receive SMS messages from tkxel. Reply 'STOP' to opt out anytime.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#5B21B6] hover:bg-[#4c1d95] text-white font-bold py-4.5 px-6 rounded-[4px] transition-colors duration-300 shadow-md text-base tracking-wide"
              >
                Book Free Consultation
              </button>

              {/* Disclaimer */}
              <p className="text-[12px] leading-[1.5] text-slate-400 pt-2">
                By "Submitting" this form, you are agreeing to tkxel's{" "}
                <a href="#" className="text-[#7c3aed] hover:underline">Terms of Use</a> and{" "}
                <a href="#" className="text-[#7c3aed] hover:underline">Privacy Policy</a>. We will never sell, or trade your personal information, including phone numbers, with any third parties under any circumstances.
              </p>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}