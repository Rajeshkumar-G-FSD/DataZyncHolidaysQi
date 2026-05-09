/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  ArrowRight, 
  ArrowUpRight, 
  Menu, 
  Globe, 
  Plane, 
  Ship, 
  Rocket, 
  MessageSquare, 
  Maximize2, 
  Eye 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Types ---

type View = "home" | "about" | "services" | "visa" | "booking" | "gallery";

const IMAGES = {
  DUBAI_HERO: "https://lh3.googleusercontent.com/aida-public/AB6AXuDp5qN5RANbBap4mcGdibGH06uUmw79OeLAkUfWj6zrylNdI4NubgSBhxM0R4hdLUWoM90dIYJwk-X_odiMj-I_tURbcF2a4FHXdvzlcwBm8KCPvUy9DgyraYGQTOp-BPs4WeDPeLK2QDFhCJ6vzniv7LFRrbgjHbI8inGP4sYSqVblCXhaqXfEqKbSn2bKu_ycqxY2vUCkl2DvFcNnMXsVGa1_KQa2KP1iCrQZyOnvm51UJu8Ms_W7f4iNpCnrOYNVTovUtdPMCBdW",
  MALDIVES: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEsJ5RF6iCJ35eJzXLHDK9UKebLHPX0jbIRoj55P8DrlPl1RgDFAQ0x0AM0UUlk21dtwgPLELrrxfF-qqFn139g_uUOjuiucTYh_6CfDuU5uGGbH88ywD1JgX6SBL4hxyQNAtfEbvJ_MO_26_B_Rm87DCF6a1bxZPU76uIpaVFF_X6SCjxtDjEZj2eOeMS5v0pd3BEY9gLe8sdVVyDKLmWk9Op4N-6LXhYhzkZD_DSdv_z_UOPJvK989SnzoemYzynzOJ2k4rl4D-j",
  SWITZERLAND: "https://lh3.googleusercontent.com/aida-public/AB6AXuANaco2kYq8EGnPXUHPzxXbznULznAqi-NJMEQIpWzVUug5Pbzow-7V7s3q4kJzoIC897rqoNdKnbCAhtrDuZfOpyP39gyYgWC5o_mya365VF6-lxoJmP7uC4ogbz3LyBiUnOqIPfoHSYB8SYyIssnvCwRI0xiQ8wvaaqLydtS6Zq-uX0R-f_6xXRUkVQsscYz6n8wAx4DcsLmDF5s7-pUeO_4dqr2SSAYrEd5KMEjXiYF4xi49Jq0ZbB7kzTUdfG6qmilzqCp5-54d",
  EARTH_SPACE: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2hmU9OvwCeRsdogbcfldNgVuh5BY1UIlz2gVp8APxyli7sLv20QoQQzpZh4CBHHAx4wJPsFXJnr27hIKoy6cKUKCnKn379UepsVHDh_dj0Wp7ArZ5cKHYc8fXMAK2N9Guqm8o5QgH8t4n05-bdnXKaDuGBbmDF5Sk1zG5apv3sIUILTvtdjjECF263efp1fDCWzD8p0O0ssT1gVwXZ-gJMwNmezY0C5sgNTHVmbnh2OIZ-TSVhBTGHxoOubsEAE4TL48exFzYT0lA",
  STATION_INTERIOR: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmPtowhKoSDa3OQg3om6u2Q337abxcz23G0zPZpbDpg4qAk51t-rOBYKgPprbnXam853tEaY8kNGh-JPGBBGcWf0_iqh1mRAHnUNGne8lGTQKIl1t9Q3y22dIMyl7rFIRt35VtTYGguHAMHtnUcjabREvgbexWs5K2TNIRYBDKiLepm-Y4VGKadxmc9EoXyUtjOO9TBJHtE0M-DC9TJr7UKErfVVj2Pvd5veUzeK0WDb1z_XmqcB648TOYqlMnKnnOWO7F9c2sXiWK",
  MARS: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzl_NGzn7fLLsO794WQaWs3BawbNdZPezFNSfAUoIzX6aj2tFNPYt9c5sumZN4vad9Qe3GS1bpGesoScFlsWUa4vgIpKV2QnquNevJLDsHT4pnDEA7OJDmFryw8MPbPjZvud-2f-DdPuJPPcBGc_Oe-9BQXLAdEme-qOZSrsmO8feZEnrk39vv2DbvAKfCGZNSiCjWfcgIPFu_QfwijfiiZXvAOtBkcXAPFlX8diIVvWTD3RCUxdRVWL8KAbbQ9J1xtJPCiwPS_4Oi",
  HULL: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaCPMaDbqyAJSLzS4hP5NGKSMM7aX2rwnbArlU8UIbXqRzjAvjemXOTN8wqMaxl_ennr5S9zwn--4sJ2grciuJZ-d5PjcPUi-HzlQh5h3ZKx0GDsZQJb-mblEYQAqrKVf6SG05oHF3CgFLr57SoODHKw7fJbCEy9IVp753LoLzArmBXrCnRhNx05UzN0KGEe_ICELkrnKqizKjgDLfFTH-ntOSgGOagxOOEMwKcNdXsZL6AmG7xEUpgdeObeAuStwE9ZYQ9Hj1O0l9",
  NEBULA: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTpg6T9_ceeQaoks6ccnIPlJ6XT1uvk7YbFyBphdGjWnBdZf1qO1OijFxqD6zX1OG-m7vlaXEIAxR5q81eaBPleZDEVdEEm2LL96OtPTmslsr2gwNvRap4uXrHX3LWTJ6y3Uzc_aMXAciUdIjc5NxjnhtKrvbtfb18LbpOLWb052Rqbj3cYqyFJJgRLzLsQlO-obbji-d4fNIiwIcu3vRULd1Zy2Q7l0_YZ9D99_Sk5HzEurYX2XOZowvuRacbfUvH3Cck-HeJx3xM",
  WARP: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlU184iKjPBvx0l-BYVn_tUOH1Vn8L9wm2T-lB3qOnwsJrWSk0P6YkJwne0YgUi0_2I4jdjZAv6gGZoqeP1zF-hEBb9aDzUj6IW0PjSdrv57m30O07eK1Fi9B_FK3vYTCixQtJfURqWGWU_J93Klw1e0C73c5YgBgYQM39jx9Dg88yfzFfnB8dfnMj5yRnrtE8FVo1XDBkQl6zF9_Ndj-8oOPrPJNPaCRA0puYq875DxFgQYtsKm8f3Rq4R54hMS3Hz2whaY7m_QsW",
  ASTRONAUT: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsWf6zbyO970z-cJXLYvotr1rrvuH76VSToJyNn6P9T9HA2ByTAV7y7zoFFcf5s6j3-RmOzx6WsVl6KUjpYONLT9nchux-qCsbILY-b1s2oph9CQvIsvxmqBiIoMVa2lQqw6OkIUwIezmujpK62WXZJUszD5ik2DbqDSNLdWh7hkN1v_gvJPQewI6k7xBjs2S_-o3eKmH3NzPlwcYfNdCzPk8e_ZD2uHYsluM5g4s9MR81Tw8aQaI3zsHfUeujKiML6H8o8M8C72tf",
  EARTH_BEYOND: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMAyK6jifPqpbaWpzt9SkrHJgEFySpi7TNc_HTXDw3aawxdltWXvJaCzuHUoDeIJWMvEKHnD7IABL3OgLgdMEk-2_zIAh1fznyMZ4wwTVjV4FtoCiipSL-HjtODwZGnhLSM765JkUUfi1LH8EMIQMPOXBRg_IveGkGXneZ-NiI1gvuwXx6bcBhHWK0NV5FWHWDV_plzq8y7MUI5cNDaAkgm0kwqXZl8TSpPjEsRvUDznxXGQVHOrNA6vktCkP0dKYcqXiigWSZtZES"
};

// --- Components ---

function Navbar({ currentView, setView }: { currentView: View; setView: (v: View) => void }) {
  const tabs: { id: View; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "visa", label: "Visa" },
    { id: "booking", label: "Booking" },
    { id: "gallery", label: "Gallery" },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-full px-8 py-3 glass-panel flex items-center justify-between gap-12 w-fit max-w-[95%] shadow-2xl">
      <div className="font-montserrat text-2xl font-extrabold tracking-tighter text-on-surface uppercase">
        TOURIUM
      </div>
      <div className="hidden md:flex gap-8 items-center">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setView(tab.id)}
            className={`font-label-caps transition-all duration-300 relative py-1 ${
              currentView === tab.id 
                ? "text-primary scale-110" 
                : "text-on-surface-variant/80 hover:text-on-surface"
            }`}
          >
            {tab.label}
            {currentView === tab.id && (
              <motion.div 
                layoutId="nav-underline"
                className="absolute bottom-0 left-0 right-0 h-px bg-primary"
              />
            )}
          </button>
        ))}
      </div>
      <button className="font-label-caps px-6 py-2 rounded-full border border-primary/30 hover:border-primary text-primary transition-all duration-300 hover:bg-primary/10">
        Contact
      </button>
    </nav>
  );
}

function Footer() {
  const links = ["Privacy Policy", "Terms of Service", "Luxury Standards", "Affiliates"];
  return (
    <footer className="bg-surface-container-lowest pt-40 pb-20 px-gutter border-t border-outline-variant/30">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="font-montserrat text-4xl font-bold tracking-widest uppercase">TOURIUM</div>
          <p className="font-body-md text-on-surface-variant max-w-sm">
            Redefining luxury travel through cinematic experiences and limitless exploration.
          </p>
        </div>
        <div className="flex flex-col md:items-end justify-between gap-8">
          <div className="flex flex-wrap gap-8">
            {links.map(l => (
              <button key={l} className="font-body-md text-on-surface-variant hover:text-primary transition-all hover:translate-x-1">
                {l}
              </button>
            ))}
          </div>
          <div className="font-body-md text-on-surface-variant/80">
            © 2024 TOURIUM INTERSTELLAR TRAVEL. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- Views ---

function HomeView({ setView }: { setView: (v: View) => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative"
    >
      {/* Hero Section */}
      <header className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.DUBAI_HERO} 
            alt="Dubai Skyline" 
            className="w-full h-full object-cover opacity-60 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/40 to-background" />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center flex flex-col items-center">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-display-lg text-on-surface text-glow mb-6"
          >
            EXPLORE THE<br />WORLD WITH <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">TOURIUM</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-body-lg text-on-surface-variant max-w-2xl mb-12"
          >
            Elevate your journey. Experience limitless possibility through our curated, multi-dimensional luxury travel experiences across the globe.
          </motion.p>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <button 
              onClick={() => setView("booking")}
              className="glass-panel px-8 py-4 rounded-full font-label-caps text-primary border border-primary/50 hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(201,198,197,0.3)] transition-all duration-500 flex items-center gap-2 group"
            >
              Start Journey <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full font-label-caps text-on-surface-variant border border-white/10 hover:bg-white/5 transition-all duration-500">
              Discover More
            </button>
          </motion.div>
        </div>
      </header>

      {/* Destinations Section */}
      <section className="py-section-gap px-gutter max-w-container-max mx-auto">
        <div className="mb-20">
          <h2 className="font-headline-xl text-on-surface mb-4">CURATED DESTINATIONS</h2>
          <p className="font-body-md text-on-surface-variant max-w-xl">
            Immerse yourself in our exclusive collection of planetary highlights, curated for the modern explorer.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[700px]">
          <div className="md:col-span-8 glass-card rounded-3xl overflow-hidden relative group">
            <img 
              src={IMAGES.MALDIVES} 
              alt="Maldives" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent" />
            <div className="absolute bottom-12 left-12">
              <span className="font-label-caps text-primary block mb-2">Tropical Sanctuary</span>
              <h3 className="font-headline-md text-on-surface">MALDIVES</h3>
            </div>
          </div>
          <div className="md:col-span-4 glass-card rounded-3xl overflow-hidden relative group">
            <img 
              src={IMAGES.SWITZERLAND} 
              alt="Switzerland" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent" />
            <div className="absolute bottom-12 left-12">
              <span className="font-label-caps text-primary block mb-2">Alpine Retreat</span>
              <h3 className="font-headline-md text-on-surface">SWITZERLAND</h3>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function ServicesView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-40 max-w-container-max mx-auto px-gutter"
    >
      {/* Services Hero */}
      <div className="flex flex-col md:flex-row gap-16 mb-section-gap items-center">
        <div className="w-full md:w-1/2">
          <p className="font-label-caps text-primary mb-6 tracking-[0.3em]">REDEFINING EXPLORATION</p>
          <h1 className="font-display-lg text-on-surface text-glow mb-8 uppercase">BEYOND<br />THE HORIZON</h1>
          <p className="font-body-lg text-on-surface-variant max-w-md mb-12">
            Tourium curates exclusive journeys that transcend traditional tourism. We architect spatial experiences for the modern elite, blending cutting-edge convenience with visceral planetary immersion.
          </p>
          <div className="flex gap-12 pt-8 border-t border-outline-variant/30">
            <div>
              <div className="font-headline-xl text-primary text-glow">10K+</div>
              <div className="font-label-caps text-on-surface-variant">ELITE TRAVELERS</div>
            </div>
            <div>
              <div className="font-headline-xl text-primary text-glow">50+</div>
              <div className="font-label-caps text-on-surface-variant">SANCTUARIES</div>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative h-[500px] md:h-[700px] rounded-[3rem] overflow-hidden">
          <img 
            src={IMAGES.EARTH_BEYOND} 
            alt="Earth" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-12 left-12 glass-card p-6 rounded-2xl max-w-xs">
            <div className="flex items-center gap-4 mb-3">
              <Rocket className="w-6 h-6 text-primary fill-current" />
              <span className="font-label-caps text-on-surface">NEXT DEPARTURE</span>
            </div>
            <div className="font-headline-md text-on-surface">AURA STATION</div>
            <div className="text-sm text-on-surface-variant mt-1">Low Earth Orbit • 45 Min</div>
          </div>
        </div>
      </div>

      {/* Capabilities */}
      <section className="mb-section-gap text-center">
        <p className="font-label-caps text-primary mb-4">OUR CAPABILITIES</p>
        <h2 className="font-headline-xl text-on-surface mb-20">ARCHITECTED EXPERIENCES</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "INTERNATIONAL TOURS", desc: "Curated itineraries across the globe's most exclusive destinations.", icon: Globe },
            { title: "FLIGHT BOOKING", desc: "Seamless charter and first-class logistics with terrestrial transfers.", icon: Plane },
            { title: "LUXURY CRUISES", desc: "Trans-oceanic sanctuaries aboard vessels engineered for comfort.", icon: Ship }
          ].map((s, idx) => (
            <div key={s.title} className={`glass-card rounded-[2rem] p-10 flex flex-col items-center group transition-all duration-500 ${idx === 1 ? "md:-translate-y-12" : ""}`}>
              <div className="w-20 h-20 rounded-full border border-primary/20 flex items-center justify-center mb-8 group-hover:border-primary group-hover:bg-primary/10 transition-all">
                <s.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-headline-md text-on-surface mb-4">{s.title}</h3>
              <p className="font-body-md text-on-surface-variant mb-8">{s.desc}</p>
              <button className="font-label-caps text-primary flex items-center gap-2 group-hover:gap-4 transition-all">
                Explore <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Frictionless Borders */}
      <section className="py-section-gap bg-surface-container-low/50 rounded-[4rem] px-12 md:px-20 border border-white/5 mb-section-gap">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          <div className="w-full md:w-5/12">
            <p className="font-label-caps text-primary mb-4">GLOBAL CLEARANCE</p>
            <h2 className="font-headline-xl text-on-surface mb-8">FRICTIONLESS<br />BORDERS</h2>
            <p className="font-body-lg text-on-surface-variant mb-10">
              Our proprietary clearance protocol eliminates geopolitical friction. We orchestrate all documentation while you focus on the destination.
            </p>
            <button className="px-8 py-4 border border-white/20 text-on-surface rounded-full font-label-caps hover:bg-white/5 transition-all flex items-center gap-4">
              Initiate Clearance <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="w-full md:w-7/12 space-y-12 relative">
            <div className="absolute left-[27px] top-4 bottom-4 w-px bg-white/10" />
            {[
              { id: "01", title: "Biometric Submission", desc: "Secure capture of identity vectors via encrypted portal." },
              { id: "02", title: "Diplomatic Processing", desc: "Priority routing through international consular channels." },
              { id: "03", title: "Digital Authorization", desc: "Instant deployment of cryptographic travel credentials." }
            ].map(step => (
              <div key={step.id} className="flex gap-8 group">
                <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center shrink-0 group-hover:border-primary transition-all z-10 text-primary font-label-caps">
                  {step.id}
                </div>
                <div className="glass-card p-6 rounded-[1.5rem] w-full">
                  <h4 className="font-headline-md text-xl font-bold mb-2">{step.title}</h4>
                  <p className="font-body-md text-on-surface-variant">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function BookingView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <header className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.EARTH_SPACE} 
            alt="Earth Space" 
            className="w-full h-full object-cover opacity-40 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/10 via-background/60 to-background" />
        </div>
        <div className="relative z-10 text-center px-gutter">
          <h1 className="font-display-lg text-on-surface uppercase mb-6">Initiate Sequence</h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Secure your passage. Experience the pinnacle of interstellar luxury and curate your bespoke journey beyond the atmosphere.
          </p>
        </div>
      </header>

      <main className="max-w-container-max mx-auto px-gutter mb-section-gap pt-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Booking Form */}
          <div className="md:col-span-7 glass-card rounded-[2.5rem] p-12">
            <h2 className="font-headline-xl text-on-surface mb-12 border-b border-white/10 pb-6">Manifest Entry</h2>
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-label-caps text-on-surface-variant">Passenger Name</label>
                  <input className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-primary transition-all font-body-md" placeholder="Enter full name" />
                </div>
                <div className="space-y-3">
                  <label className="font-label-caps text-on-surface-variant">Identification Code</label>
                  <input className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-primary transition-all font-body-md" placeholder="Passport or ID" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="font-label-caps text-on-surface-variant">Destination Sector</label>
                <select className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-primary transition-all font-body-md appearance-none">
                  <option className="bg-background">Select Orbital Destination</option>
                  <option className="bg-background">Lunar Resort Alpha</option>
                  <option className="bg-background">Martian Highlands</option>
                  <option className="bg-background">Low Earth Orbit</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-label-caps text-on-surface-variant">Departure Window</label>
                  <input type="date" className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-primary transition-all font-body-md" />
                </div>
                <div className="space-y-3">
                  <label className="font-label-caps text-on-surface-variant">Return Window</label>
                  <input type="date" className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-primary transition-all font-body-md" />
                </div>
              </div>
              <button className="w-full py-5 rounded-full border border-primary/40 text-primary font-label-caps brightness-125 hover:bg-primary/10 transition-all shadow-primary/20 hover:shadow-2xl mt-8">
                Confirm Allocation
              </button>
            </form>
          </div>

          {/* Side Panels */}
          <div className="md:col-span-5 flex flex-col gap-8">
            <div className="glass-card rounded-[2.5rem] p-8 flex-grow">
              <h3 className="font-headline-md mb-4 uppercase">Concierge Desk</h3>
              <p className="font-body-md text-on-surface-variant mb-6">
                Require immediate assistance? Our stellar concierge team is available across all time zones.
              </p>
              <button className="flex items-center gap-3 text-primary font-label-caps hover:text-white transition-all">
                <MessageSquare className="w-5 h-5" /> Secure Comms Channel
              </button>
            </div>
            <div className="rounded-[2.5rem] overflow-hidden h-[300px] relative group cursor-pointer border border-white/5 shadow-2xl">
              <img 
                src={IMAGES.STATION_INTERIOR} 
                alt="Station" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent" />
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div>
                  <p className="font-label-caps text-primary mb-1">Preview</p>
                  <p className="font-headline-md text-on-surface">Lunar Suite Alpha</p>
                </div>
                <Maximize2 className="w-10 h-10 p-2 rounded-full glass-panel" />
              </div>
            </div>
          </div>
        </div>

        {/* Archives */}
        <section className="pt-40">
          <div className="text-center mb-20">
            <h2 className="font-display-lg uppercase mb-4">Visual Archives</h2>
            <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Glimpse the extraordinary. A curated collection of destinations awaiting your arrival.
            </p>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[IMAGES.MARS, IMAGES.NEBULA, IMAGES.HULL, IMAGES.WARP, IMAGES.ASTRONAUT].map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="break-inside-avoid relative rounded-3xl overflow-hidden group cursor-pointer border border-white/5 shadow-xl"
              >
                <img 
                  src={img} 
                  alt={`Archive ${i}`} 
                  className="w-full h-auto grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Eye className="w-12 h-12 text-white font-light" />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-16">
            <button className="font-label-caps text-on-surface hover:text-primary transition-all border-b border-white/20 hover:border-primary pb-1">
              Load Additional Archives
            </button>
          </div>
        </section>
      </main>
    </motion.div>
  );
}

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>("home");

  const renderContent = () => {
    switch (view) {
      case "home": return <HomeView setView={setView} />;
      case "about": 
      case "services": 
      case "visa": return <ServicesView />;
      case "booking":
      case "gallery": return <BookingView />;
      default: return <HomeView setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar currentView={view} setView={setView} />
      
      <AnimatePresence mode="wait">
        <main key={view}>
          {renderContent()}
        </main>
      </AnimatePresence>

      <Footer />
    </div>
  );
}
