import React, { useState } from "react";
import { 
  FileSpreadsheet, PenTool, Box, Layers, Film, Video, BookOpen, 
  ChevronRight, Calendar, User, ArrowUpRight, CheckCircle2, 
  MapPin, Phone, Mail, Award, Cpu, Star, ExternalLink, Send, Check
} from "lucide-react";
import { SERVICES_DATA } from "../data";
import ThreeHero from "./ThreeHero";

// Map icon strings to Lucide components safely
const IconMap: Record<string, React.ComponentType<any>> = {
  FileSpreadsheet,
  PenTool,
  Box,
  Layers,
  Film,
  Video,
  BookOpen
};

// ==========================================
// 1. HOME VIEW
// ==========================================
interface HomeViewProps {
  onNavigate: (path: string) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="bg-black min-h-screen text-white relative">
      
      {/* Immersive 3D Hero Section */}
      <div className="relative h-[80vh] md:h-[90vh] w-full flex items-center justify-center overflow-hidden border-b border-slate-900">
        
        {/* ThreeJS Component as dynamic background */}
        <ThreeHero />

        {/* Floating gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/40 pointer-events-none" />

        {/* Hero Content Overlay */}
        <div className="absolute z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center sm:text-left">
          <div className="max-w-3xl space-y-6">
            <span className="font-mono text-xs font-semibold text-brand tracking-widest uppercase bg-brand/10 px-3.5 py-1.5 rounded-full border border-brand/20 inline-flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              <span>Donart Artistry Portfolio Workspace</span>
            </span>

            <h1 className="text-4xl sm:text-6xl font-sans font-bold tracking-tight text-white leading-tight">
              2D/3D Modeling<br />
              <span className="text-brand">& Animations.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-xl leading-relaxed max-w-2xl font-sans">
              Professional 2D/3D modeling, precise engineering works, dynamic animations, pencil sketches, and custom video editing.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4 pt-4">
              <button
                onClick={() => onNavigate("/work")}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-black font-sans text-sm font-bold shadow-lg shadow-brand/15 hover:shadow-brand/25 active:scale-[0.98] transition-all flex items-center justify-center space-x-2 group"
              >
                <span>See My Work</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              
              <button
                onClick={() => onNavigate("/contact")}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white font-sans text-sm font-semibold transition-all flex items-center justify-center space-x-2"
              >
                <span>Request Custom Project</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll down tip */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 opacity-60">
          <span className="font-mono text-[9px] tracking-widest text-slate-400 uppercase">Interactive Scene — Drag to Rotate</span>
          <div className="w-1.5 h-6 rounded-full bg-brand/30 flex justify-center p-0.5">
            <div className="w-1 h-2 rounded-full bg-brand animate-bounce" />
          </div>
        </div>

      </div>

      {/* Featured Preview Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="font-mono text-[10px] text-brand uppercase tracking-widest block mb-2">Portfolio highlights</span>
            <h2 className="text-3xl font-sans font-bold text-white tracking-tight">Curated Showreels</h2>
          </div>
          <button 
            onClick={() => onNavigate("/work")}
            className="mt-4 md:mt-0 text-xs font-semibold text-brand hover:text-brand-hover flex items-center space-x-1 group"
          >
            <span>Explore All 105+ Drafts</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Quick Nav Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-slate-900 border border-slate-850 hover:border-brand/20 rounded-2xl overflow-hidden group transition-all duration-300">
            <div className="aspect-video w-full relative bg-slate-950 overflow-hidden">
              <img 
                src="/assets-art/PENCIL SKETCH/TOM HOLLAND.jpg" 
                alt="Pencil Sketch"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.currentTarget.src = "/assets-art/PENCIL SKETCH/KRATOS.jpg"; }}
              />
              <span className="absolute top-4 left-4 bg-slate-950/80 border border-slate-800 text-brand text-[9px] font-mono uppercase font-bold px-2.5 py-1 rounded">
                Pencil Sketch
              </span>
            </div>
            <div className="p-6 space-y-2">
              <h3 className="font-sans font-bold text-lg text-white">Pencil Sketch</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Collection of 105 high-quality hand-drawn sketches, realism portraits, and traditional line drafts.
              </p>
              <button 
                onClick={() => onNavigate("/work")}
                className="pt-2 text-xs font-semibold text-brand flex items-center space-x-1 group-hover:text-brand-hover transition-colors"
              >
                <span>View Sketch Vault</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900 border border-slate-850 hover:border-brand/20 rounded-2xl overflow-hidden group transition-all duration-300">
            <div className="aspect-video w-full relative bg-slate-950 overflow-hidden">
              <img 
                src="/assets-art/3D MODELLING/CAMERO 2.jpg" 
                alt="3D Modelling"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.currentTarget.src = "/assets-art/PENCIL SKETCH/TOM HOLLAND.jpg"; }}
              />
              <span className="absolute top-4 left-4 bg-slate-950/80 border border-slate-800 text-brand text-[9px] font-mono uppercase font-bold px-2.5 py-1 rounded">
                3D Modelling
              </span>
            </div>
            <div className="p-6 space-y-2">
              <h3 className="font-sans font-bold text-lg text-white">3D Modelling</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                High-precision 3D CAD modeling, solid and surface designs with embedded YouTube walkthrough processes.
              </p>
              <button 
                onClick={() => onNavigate("/work")}
                className="pt-2 text-xs font-semibold text-brand flex items-center space-x-1 group-hover:text-brand-hover transition-colors"
              >
                <span>Inspect 3D Designs</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900 border border-slate-850 hover:border-brand/20 rounded-2xl overflow-hidden group transition-all duration-300">
            <div className="aspect-video w-full relative bg-slate-950 overflow-hidden">
              <img 
                src="/assets-art/3D MODELLING/DEV 02.jpg" 
                alt="Animations"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.currentTarget.src = "/assets-art/PENCIL SKETCH/KRATOS.jpg"; }}
              />
              <span className="absolute top-4 left-4 bg-slate-950/80 border border-slate-800 text-brand text-[9px] font-mono uppercase font-bold px-2.5 py-1 rounded">
                Animations
              </span>
            </div>
            <div className="p-6 space-y-2">
              <h3 className="font-sans font-bold text-lg text-white">Animations</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Dynamic kinetic simulations, motion graphics, and physical exploded assemblies designed and hosted on YouTube.
              </p>
              <button 
                onClick={() => onNavigate("/work")}
                className="pt-2 text-xs font-semibold text-brand flex items-center space-x-1 group-hover:text-brand-hover transition-colors"
              >
                <span>Play Animations</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

// ==========================================
// 2. ABOUT VIEW
// ==========================================
export function AboutView() {
  const skills = [
    { name: "Pencil Sketch", percent: 97, note: "Bespoke realism portraits, line art, shading & character sketches" },
    { name: "Engineering Works", percent: 92, note: "Technical drafting, blueprint layouts, ASME/ISO standard compliance" },
    { name: "Animations", percent: 88, note: "2D and 3D exploded assemblies, motion graphics & YouTube walkthroughs" },
    { name: "2D Works", percent: 90, note: "2D CAD schematics, vector art illustration & dynamic layout profiles" },
    { name: "3D Modelling", percent: 94, note: "High-precision 3D CAD modeling, solid & surface designs, KeyShot rendering" },
    { name: "Video Editing", percent: 85, note: "Time-lapse pacing, YouTube content, professional post-production & audio syncing" }
  ];

  return (
    <section className="bg-black py-16 text-slate-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Card / Header block without Image Column */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12 mb-16 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-brand/5 to-transparent pointer-events-none" />
          
          <div className="space-y-6 max-w-3xl">
            <span className="font-mono text-xs font-semibold text-brand tracking-widest uppercase bg-brand/10 px-3.5 py-1.5 rounded-full border border-brand/20 inline-block">
              About the Artist
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold text-white tracking-tight leading-tight">
              Donart Artistry
            </h2>
            <p className="text-slate-300 text-lg sm:text-xl leading-relaxed italic border-l-4 border-brand pl-4 font-sans">
              "I am a multi-disciplinary artist and designer specializing in 2D/3D modeling and animations."
            </p>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Combining traditional drawing craftsmanship with advanced digital design workflows, I deliver professional solutions across both artistic and industrial engineering fields. I specialize in bespoke pencil sketch portraiture, precision engineering works, dynamic 2D/3D modeling and animations, and professional video editing services.
            </p>

            {/* List of high points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/60">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">2D/3D Modeling & Animations</h4>
                  <p className="text-xs text-slate-500 mt-0.5">High-fidelity assemblies, motion kinematics, and exploded views.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">ASME/ISO Technical Blueprinting</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Precise manufacturing specifications, tolerances, and GD&T compliance.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skill Bars block */}
        <div className="border-t border-slate-900 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-2xl font-sans font-bold text-white">Technical Skillset Profile</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Expertise levels cultivated over years of self-taught experimentation, professional fine arts commissions, and collaborative 2D/3D design projects.
            </p>
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2">Primary Software & Equipment</h4>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex justify-between"><span>• Graphite & Charcoal Pens</span> <span className="text-brand font-bold">Traditional Master</span></li>
                <li className="flex justify-between"><span>• AutoCAD Mechanical / 2D DXF</span> <span className="text-brand font-bold">Advanced</span></li>
                <li className="flex justify-between"><span>• SolidWorks / 3D CAD Drafting</span> <span className="text-brand font-bold">Advanced</span></li>
                <li className="flex justify-between"><span>• Blender & Octane Engine</span> <span className="text-brand font-bold">Intermediate</span></li>
                <li className="flex justify-between"><span>• Adobe Premiere / After Effects</span> <span className="text-brand font-bold">Advanced</span></li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {skills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-sans font-semibold text-white">{skill.name}</span>
                  <span className="font-mono text-brand font-bold">{skill.percent}%</span>
                </div>
                
                {/* Visual Bar */}
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-gradient-to-r from-brand to-brand-hover rounded-full" 
                    style={{ width: `${skill.percent}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-500 font-mono">{skill.note}</p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

// ==========================================
// 3. SERVICES VIEW
// ==========================================
export function ServicesView() {
  return (
    <section className="bg-black py-16 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-semibold text-brand tracking-widest uppercase bg-brand/5 px-3 py-1 rounded-full border border-brand/10 inline-block mb-3">
            Services Index
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-white tracking-tight mb-4">
            Drafting, Surfacing, and Sketching Solutions
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Professional workflow and strict compliance to specifications across both engineering and artistic domains.
          </p>
        </div>

        {/* 7 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => {
            const IconComponent = IconMap[service.iconName] || Box;
            return (
              <div 
                key={service.id}
                className="bg-slate-900 border border-slate-850 rounded-2xl p-6 hover:border-brand/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  {/* Icon Block */}
                  <div className="w-12 h-12 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  
                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h3 className="font-sans font-bold text-xl text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Features list */}
                <div className="mt-6 pt-6 border-t border-slate-850">
                  <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider block mb-3">Core Scope Includes:</span>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand mt-1.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

// ==========================================
// 4. CONTACT VIEW
// ==========================================

// Configurable recipient email for FormSubmit
const FORM_SUBMIT_EMAIL = "donartartistry@gmail.com";

export function ContactView() {
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formProjectType, setFormProjectType] = useState("");
  const [formMsg, setFormMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const nameVal = formName.trim();
    const emailVal = formEmail.trim();
    const phoneVal = formPhone.trim();
    const msgVal = formMsg.trim();

    if (!nameVal || !emailVal || !phoneVal || !msgVal) {
      setSubmitError("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${FORM_SUBMIT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Name: nameVal,
          Email: emailVal,
          Phone: phoneVal,
          "Project Type": formProjectType.trim() || "Not Specified",
          "Project Description": msgVal,
          _subject: `New Project Inquiry from ${nameVal}`
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success === "true" || data.success === true) {
        setSubmitted(true);
        setFormName("");
        setFormEmail("");
        setFormPhone("");
        setFormProjectType("");
        setFormMsg("");
        
        // Auto-reset submission state after 5 seconds to allow sending another inquiry
        setTimeout(() => {
          setSubmitted(false);
        }, 5000);
      } else {
        throw new Error(data.message || "Failed to submit project inquiry.");
      }
    } catch (err: any) {
      console.error("Submission Error:", err);
      setSubmitError(err.message || "Something went wrong while sending your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-black py-16 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs font-semibold text-brand tracking-widest uppercase bg-brand/5 px-3 py-1 rounded-full border border-brand/10 inline-block mb-3">
            Inquiry Center
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-white tracking-tight mb-4">
            Initiate a Project Build
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Reach out through email, phone, or the contact inquiry form below to discuss custom pencil sketching, comic book art, or 3D assemblies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Quick Communication Info Panels (Left) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-sans font-bold text-white mb-2">Direct Communication Channels</h3>
            
            <div className="bg-slate-900 border border-slate-850 rounded-2xl p-6 space-y-6">
              
              {/* Email Item */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-brand" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-semibold text-sm text-white">Email Address</h4>
                  <p className="text-xs text-slate-400">Send high-volume files, references, and sketch details here.</p>
                  <a 
                    href="mailto:donartartistry@gmail.com" 
                    className="inline-flex items-center text-xs font-mono text-brand hover:text-brand-hover font-bold"
                  >
                    <span>donartartistry@gmail.com</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                  </a>
                </div>
              </div>

              {/* Call direct */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-brand" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-semibold text-sm text-white">Direct Phone Support</h4>
                  <p className="text-xs text-slate-400">Available Mon-Sat, 9:00 AM - 7:00 PM.</p>
                  <a 
                    href="tel:+918438418187" 
                    className="inline-flex items-center text-xs font-mono text-slate-300 hover:text-white font-bold"
                  >
                    <span>+91 84384 18187</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                  </a>
                </div>
              </div>

              {/* Pinterest Item */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                  <ExternalLink className="w-5 h-5 text-red-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-semibold text-sm text-white">Pinterest Profile</h4>
                  <p className="text-xs text-slate-400">Browse dynamic sketches, portfolios, and comic studies.</p>
                  <a 
                    href="https://in.pinterest.com/DONARTARTISTRY/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center text-xs font-mono text-brand hover:text-brand-hover font-bold"
                  >
                    <span>@DONARTARTISTRY</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                  </a>
                </div>
              </div>

              {/* Behance Portfolio */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                  <ExternalLink className="w-5 h-5 text-blue-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-semibold text-sm text-white">Behance Showcase</h4>
                  <p className="text-xs text-slate-400">Explore complete layout designs and sketch series.</p>
                  <a 
                    href="https://www.behance.net/parichinataraj" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center text-xs font-mono text-brand hover:text-brand-hover font-bold"
                  >
                    <span>parichinataraj</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                  </a>
                </div>
              </div>

              {/* Freelancer Profile */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0">
                  <ExternalLink className="w-5 h-5 text-brand" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-semibold text-sm text-white">Hire on Freelancer</h4>
                  <p className="text-xs text-slate-400">Order custom sketches and secure milestone projects.</p>
                  <a 
                    href="https://www.freelancer.in/u/Parichith" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center text-xs font-mono text-brand hover:text-brand-hover font-bold"
                  >
                    <span>Parichith (donart artistry)</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                  </a>
                </div>
              </div>

            </div>

            {/* Location block */}
            <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-4">Location & Coverage</h4>
              <div className="flex items-center space-x-3 text-slate-300 text-sm">
                <MapPin className="w-5 h-5 text-brand shrink-0" />
                <span>India (Providing Art & Drafting Services Worldwide)</span>
              </div>
            </div>

          </div>

          {/* Simple Contact Form Overlay (Right) */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 border border-slate-850 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <h3 className="text-lg sm:text-xl font-sans font-bold text-white mb-2">Send an Electronic Inquiry</h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                Fill in the details regarding size, references, comic art queries, or materials, and I will respond with a quote proposal.
              </p>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base">Inquiry Successfully Transmitted</h4>
                    <p className="text-slate-400 text-xs mt-1">Thank you! Your quote calculations will be emailed within 24 hours.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sophia Rodriguez"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. sophia.r@email.com"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block">Project Type (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. Pencil Sketch, 3D Assembly"
                        value={formProjectType}
                        onChange={(e) => setFormProjectType(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block">Project Description *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Please define desired dimensions, comic reference styling, file format, sketch type (graphite pencil portrait, traditional lines, custom drawing commissions)..."
                      value={formMsg}
                      onChange={(e) => setFormMsg(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-brand transition-colors resize-y"
                    />
                  </div>

                  {submitError && (
                    submitError.toLowerCase().includes("activation") || submitError.toLowerCase().includes("activate") ? (
                      <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 text-xs font-sans">
                        <p className="font-bold text-sm">Action Required: Activate Your Form</p>
                        <p className="mt-1 leading-relaxed text-slate-300">
                          FormSubmit has sent an activation email to <strong className="text-white">donartartistry@gmail.com</strong>.
                        </p>
                        <p className="mt-2 leading-relaxed text-slate-300">
                          Please check your inbox (including the spam/promotions folder) and click the <strong className="text-brand">"Activate Form"</strong> link. Once activated, all subsequent submissions will reach you instantly.
                        </p>
                      </div>
                    ) : (
                      <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs font-sans">
                        <p className="font-bold">Submission Failed</p>
                        <p className="mt-1">{submitError}</p>
                      </div>
                    )
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 bg-brand hover:bg-brand-hover text-black font-sans text-sm font-bold rounded-xl shadow-lg shadow-brand/15 hover:shadow-brand/25 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                        <span>Submitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Project Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
