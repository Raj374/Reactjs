'use client';

import { useState } from "react";
import Card from "./components/Card";
import Slider from "./components/Slider";
import { 
    Zap, 
    Shield, 
    Gauge, 
    Cpu, 
    Sparkles, 
    Mail, 
    Compass 
} from "lucide-react";

type PaintOption = {
    colorName: string;
    hex: string;
    image: string;
    accentClass: string;
    glowClass: string;
    description: string;
    finishType: string;
    coatingCost: string;
};

const paintOptions: PaintOption[] = [
    {
        colorName: "Midnight Obsidian",
        hex: "#09090b",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1000&auto=format&fit=crop&q=80",
        accentClass: "from-zinc-800 to-zinc-950",
        glowClass: "shadow-zinc-500/20",
        description: "A triple-layered stealth coating designed to absorb light and showcase aggressive styling contours.",
        finishType: "Matte Carbon Stealth",
        coatingCost: "Included in GT base"
    },
    {
        colorName: "Volcano Crimson",
        hex: "#be123c",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000&auto=format&fit=crop&q=80",
        accentClass: "from-rose-600 to-rose-950",
        glowClass: "shadow-rose-500/20",
        description: "Infused with metallic gold flakes that activate under direct sunlight, representing pure track combustion.",
        finishType: "Chroma-Metallic Gloss",
        coatingCost: "$4,500 premium"
    },
    {
        colorName: "Solar Gold",
        hex: "#d97706",
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1000&auto=format&fit=crop&q=80",
        accentClass: "from-amber-500 to-amber-950",
        glowClass: "shadow-amber-500/20",
        description: "Liquid metal finish reflecting high-intensity yellow-gold hues, polished to an absolute mirror gloss.",
        finishType: "Liquid Bronze Anodized",
        coatingCost: "$6,200 premium"
    },
    {
        colorName: "Emerald Aurora",
        hex: "#0f766e",
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1000&auto=format&fit=crop&q=80",
        accentClass: "from-teal-600 to-teal-950",
        glowClass: "shadow-teal-500/20",
        description: "A dynamic color-shifting green inspired by the northern lights, shifting from deep forest to bright jade.",
        finishType: "Aurora Pearl Shift",
        coatingCost: "$5,800 premium"
    }
];

export default function Home() {
    const [activePaintIndex, setActivePaintIndex] = useState(0);
    const activePaint = paintOptions[activePaintIndex];

    const cardViewData = [
        {
            title: "Performance Engines",
            description: "Experience the raw power of high-octane twin-turbo V8 and V12 engines tuned for precision motorsport.",
            image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&auto=format&fit=crop&q=60"
        },
        {
            title: "Electric Future",
            description: "Sustainable performance meets extreme vector torque. Explore the next generation of quad-motor EV drive.",
            image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&auto=format&fit=crop&q=60"
        },
        {
            title: "Obsidian Cockpit",
            description: "Premium carbon weave panels, alcantara finishes, ambient contour lines, and jet-inspired HUD displays.",
            image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&auto=format&fit=crop&q=60"
        },
        {
            title: "Active Aero Dynamics",
            description: "Adaptive rear wing spoilers and active vent ducts engineered to slice drag and maximize cornering downforce.",
            image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&auto=format&fit=crop&q=60"
        },
        {
            title: "Garage Management",
            description: "Easily register, monitor, and configure your experimental vehicle list with our local state CRUD database.",
            image: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=600&auto=format&fit=crop&q=60"
        }
    ];

    return (
        <main className="min-h-screen bg-[#030303] text-zinc-100 flex flex-col justify-between">
            {/* 1. HERO SLIDER */}
            <Slider />

            {/* 2. INTERACTIVE PAINT CUSTOMIZER */}
            <section className="relative py-24 px-6 border-b border-zinc-900 bg-gradient-to-b from-zinc-950 to-zinc-900/40">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center md:text-left">
                        <span className="text-amber-500 font-outfit text-xs font-black uppercase tracking-[0.3em] block mb-2">Configure Studio</span>
                        <h2 className="text-4xl md:text-5xl font-outfit font-black italic text-white leading-none uppercase">
                            DYNAMIC <span className="text-gradient-gold">SPEC FINISHES</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Interactive Left specs */}
                        <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
                            <div className="glass-obsidian rounded-3xl p-8 border-zinc-800 space-y-6">
                                <div>
                                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Exterior Hue</span>
                                    <h3 className="font-outfit text-2xl font-black text-white">{activePaint.colorName}</h3>
                                </div>

                                <div className="h-[1px] bg-zinc-800/80" />

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Finish Type</span>
                                        <span className="text-xs font-semibold text-zinc-200">{activePaint.finishType}</span>
                                    </div>
                                    <div>
                                        <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Price Tier</span>
                                        <span className="text-xs font-semibold text-amber-500">{activePaint.coatingCost}</span>
                                    </div>
                                </div>

                                <div className="h-[1px] bg-zinc-800/80" />

                                <p className="text-zinc-400 text-xs leading-relaxed">
                                    {activePaint.description}
                                </p>

                                {/* Swatches Buttons */}
                                <div>
                                    <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest block mb-3">Select Spec Finish</span>
                                    <div className="flex gap-4">
                                        {paintOptions.map((opt, idx) => (
                                            <button
                                                key={opt.colorName}
                                                onClick={() => setActivePaintIndex(idx)}
                                                className={`w-10 h-10 rounded-full border-2 transition-all relative ${
                                                    activePaintIndex === idx 
                                                        ? "border-amber-500 scale-110 shadow-lg" 
                                                        : "border-zinc-800 hover:border-zinc-500"
                                                }`}
                                                style={{ backgroundColor: opt.hex }}
                                                title={opt.colorName}
                                            >
                                                {activePaintIndex === idx && (
                                                    <span className="absolute inset-1 rounded-full border border-zinc-950 opacity-60 pointer-events-none" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Right large image render */}
                        <div className="lg:col-span-8 order-1 lg:order-2">
                            <div className={`relative overflow-hidden rounded-[2.5rem] border border-zinc-800 bg-zinc-950/40 p-4 transition-all duration-700 shadow-2xl ${activePaint.glowClass}`}>
                                <div className="relative h-[250px] md:h-[450px] w-full overflow-hidden rounded-3xl">
                                    <img
                                        src={activePaint.image}
                                        alt={activePaint.colorName}
                                        className="h-full w-full object-cover transition-all duration-1000 ease-out"
                                    />
                                    {/* Vignette shadows */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/20 via-transparent to-zinc-950/20" />
                                </div>

                                {/* Speed Line Watermarks */}
                                <div className="absolute bottom-8 right-8 z-20 flex items-center gap-3 bg-zinc-950/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-zinc-800">
                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                                    <span className="font-outfit text-xs font-black uppercase tracking-[0.25em] text-white">APEX PROTOTYPE ACTIVE</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. FEATURED SPECS COLLECTION */}
            <section className="relative py-24 px-6 border-b border-zinc-900">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-16 text-center md:text-left">
                        <span className="text-amber-500 font-outfit text-xs font-black uppercase tracking-[0.3em] block mb-2">Apex Engineering</span>
                        <h2 className="text-4xl md:text-5xl font-outfit font-black italic text-white leading-none uppercase">
                            FEATURED <span className="text-gradient-gold">SPECIFICATIONS</span>
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
                        {cardViewData.map((cardData, index) => (
                            <Card
                                key={index}
                                title={cardData.title}
                                description={cardData.description}
                                image={cardData.image}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. PERFORMANCE GRID */}
            <section className="relative py-24 px-6 border-b border-zinc-900 bg-gradient-to-t from-zinc-950 to-zinc-900/10">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-16 text-center md:text-left">
                        <span className="text-amber-500 font-outfit text-xs font-black uppercase tracking-[0.3em] block mb-2">Pioneering Design</span>
                        <h2 className="text-4xl md:text-5xl font-outfit font-black italic text-white leading-none uppercase">
                            THE APEX <span className="text-gradient-gold">STANDARD</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Electric Vector Torque", desc: "Instantaneous torque distribution across each individual wheel hub for track control.", icon: Zap },
                            { title: "Active Aerodynamics", desc: "Computerized drag reduction wings adjust pitch angle 100 times per second.", icon: Gauge },
                            { title: "Carbon Composite Monocoque", desc: "Autoclaved structural monocoque chassis yielding ultra-high torsional rigidity.", icon: Shield },
                            { title: "Connected Core AI", desc: "Integrated telemetry computers mapping engine ignition outputs in real time.", icon: Cpu }
                        ].map((feat, idx) => (
                            <div key={idx} className="glass-obsidian rounded-[2rem] p-8 border-zinc-800 hover:border-amber-500/20 transition-all group duration-300">
                                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-6 transition-transform group-hover:scale-110">
                                    <feat.icon className="w-5 h-5 text-amber-500" />
                                </div>
                                <h4 className="font-outfit text-lg font-bold text-white mb-2 tracking-tight group-hover:text-amber-400 transition-colors uppercase italic">
                                    {feat.title}
                                </h4>
                                <p className="text-zinc-400 text-xs leading-relaxed font-medium">
                                    {feat.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. LUXURY FOOTER */}
            <footer className="relative bg-zinc-950 py-16 px-6 border-t border-zinc-900">
                <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Brand Details */}
                    <div className="md:col-span-5 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-yellow-600 p-0.5 shadow-md">
                                <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-zinc-950">
                                    <Compass className="h-4 w-4 text-amber-500" />
                                </div>
                            </div>
                            <span className="font-outfit text-lg font-black tracking-tight text-white uppercase">
                                APEX<span className="text-gradient-gold italic">MOTORS</span>
                            </span>
                        </div>
                        <p className="text-zinc-500 text-xs max-w-sm leading-relaxed">
                            Apex Motors is a state-of-the-art laboratory conceptualizing and manufacturing experimental road legal hypercars with zero-compromise engineering.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="w-8 h-8 rounded-lg border border-zinc-800 hover:border-amber-500/40 flex items-center justify-center text-zinc-500 hover:text-white transition-all">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                </svg>
                            </a>
                            <a href="#" className="w-8 h-8 rounded-lg border border-zinc-800 hover:border-amber-500/40 flex items-center justify-center text-zinc-500 hover:text-white transition-all">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                                </svg>
                            </a>
                            <a href="#" className="w-8 h-8 rounded-lg border border-zinc-800 hover:border-amber-500/40 flex items-center justify-center text-zinc-500 hover:text-white transition-all">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 11.54a29 29 0 0 0 .46 5.12 2.78 2.78 0 0 0 1.95 1.96c1.71.46 8.59.46 8.59.46s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96 29 29 0 0 0 .46-5.12 29 29 0 0 0-.46-5.12z" />
                                    <polygon points="9.75 15.02 15.5 11.54 9.75 8.06 9.75 15.02" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick navigation */}
                    <div className="md:col-span-3 space-y-4">
                        <h4 className="font-outfit text-xs font-bold text-white uppercase tracking-widest">
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5 text-xs text-zinc-400">
                            <li><a href="/" className="hover:text-amber-500 transition-colors">Home Page</a></li>
                            <li><a href="/addCar" className="hover:text-amber-500 transition-colors">Deploy Vehicle</a></li>
                            <li><a href="/viewCar" className="hover:text-amber-500 transition-colors">Hangar Dashboard</a></li>
                        </ul>
                    </div>

                    {/* Subscription Form */}
                    <div className="md:col-span-4 space-y-4">
                        <h4 className="font-outfit text-xs font-bold text-white uppercase tracking-widest">
                            Apex Intelligence
                        </h4>
                        <p className="text-zinc-500 text-xs leading-relaxed">
                            Subscribe to receive development telemetry updates on upcoming chassis releases.
                        </p>
                        <div className="flex gap-2 w-full max-w-sm bg-zinc-900 border border-zinc-800 p-1 rounded-xl focus-within:border-amber-500/35 transition-colors">
                            <input
                                type="email"
                                placeholder="Enter telemetry mail"
                                className="bg-transparent outline-none border-none py-2 px-3 text-xs w-full text-white placeholder-zinc-500 font-semibold"
                            />
                            <button className="bg-amber-500 hover:bg-amber-400 text-zinc-950 p-2.5 rounded-lg flex items-center justify-center transition-all btn-glow-gold">
                                <Mail className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mx-auto max-w-7xl h-[1px] bg-zinc-900 my-10" />

                <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-600 font-bold tracking-widest uppercase">
                    <span>APEX MOTORS LABS © 2026. ALL RIGHTS RESERVED.</span>
                    <span className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        ENGINEERED WITH ULTIMATE PRECISION
                    </span>
                </div>
            </footer>
        </main>
    );
}