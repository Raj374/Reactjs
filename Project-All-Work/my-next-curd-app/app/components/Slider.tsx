'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Activity, Gauge, Zap } from 'lucide-react';

type Slide = {
    id: number;
    title: string;
    highlightWord: string;
    subtitle: string;
    description: string;
    image: string;
    specs: {
        horsepower: number;
        speed: number;
        acceleration: string;
    };
}

const slides: Slide[] = [
    {
        id: 1,
        title: "EMBRACE THE",
        highlightWord: "FUTURE",
        subtitle: "APEX PERFORMANCE",
        description: "Engineered for those who don’t follow rules — they create them. Precision active aerodynamics, 720 HP of hybrid torque, and a road presence that speaks before you arrive.",
        image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=1600&auto=format&fit=crop&q=90",
        specs: {
            horsepower: 720,
            speed: 340,
            acceleration: "2.8s"
        }
    },
    {
        id: 2,
        title: "OWN THE",
        highlightWord: "STREETS",
        subtitle: "MIDNIGHT CONQUEST",
        description: "Sleek obsidian lines meet raw combustion power. Built to command the metropolis with absolute control, active exhaust valves, and an unmistakable stance.",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1600&auto=format&fit=crop&q=90",
        specs: {
            horsepower: 585,
            speed: 318,
            acceleration: "3.6s"
        }
    },
    {
        id: 3,
        title: "FEEL THE",
        highlightWord: "POWER",
        subtitle: "HYBRID DOMINANCE",
        description: "Every carbon weave designed for drag reduction, every engine map refined for track performance. A statement of pure technical supremacy.",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1600&auto=format&fit=crop&q=90",
        specs: {
            horsepower: 800,
            speed: 355,
            acceleration: "2.5s"
        }
    }
];

export default function Slider() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const changeSlide = (index: number) => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentSlide(index);
        setTimeout(() => setIsAnimating(false), 800);
    };

    const nextSlide = () => changeSlide((currentSlide + 1) % slides.length);
    const prevSlide = () => changeSlide((currentSlide - 1 + slides.length) % slides.length);

    useEffect(() => {
        const timer = setInterval(nextSlide, 7000);
        return () => clearInterval(timer);
    }, [currentSlide]);

    const activeSlide = slides[currentSlide];

    return (
        <div className="relative h-[90vh] w-full overflow-hidden bg-zinc-950">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen" />
            <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-rose-600/5 rounded-full blur-[150px] pointer-events-none z-0 mix-blend-screen" />

            {/* Slide Images Container */}
            <div className="absolute inset-0 z-0">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                    >
                        {/* Immersive Image Mask */}
                        <div className="absolute inset-0 flex justify-end">
                            <div className="relative w-full lg:w-4/5 h-full">
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="h-full w-full object-cover transition-transform duration-[7000ms] ease-out scale-105"
                                />
                                {/* Overlay Masks */}
                                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent" />
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/30" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Slide Content */}
            <div className="absolute inset-0 flex items-center z-20">
                <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
                    <div className="max-w-3xl">
                        {/* Big Watermark Number */}
                        <div className="absolute -top-10 left-10 md:left-24 -z-10 font-outfit text-[15rem] md:text-[22rem] font-black leading-none text-zinc-900/15 select-none font-mono">
                            0{activeSlide.id}
                        </div>

                        {/* Subtitle tag */}
                        <div className="mb-6 flex items-center gap-3 slide-reveal">
                            <span className="h-[1px] w-8 bg-amber-500"></span>
                            <span className="font-outfit text-xs font-black uppercase tracking-[0.3em] text-amber-500">
                                {activeSlide.subtitle}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="font-outfit text-4xl md:text-7xl font-black italic tracking-tight text-white leading-none mb-6 uppercase slide-reveal">
                            {activeSlide.title} <br />
                            <span className="text-gradient-gold">{activeSlide.highlightWord}</span>
                        </h1>

                        {/* Description */}
                        <p className="text-zinc-400 font-medium text-sm md:text-base leading-relaxed max-w-lg mb-10 pl-4 border-l-2 border-amber-500/30 slide-reveal">
                            {activeSlide.description}
                        </p>

                        {/* Dynamic Specifications Chips */}
                        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-md slide-reveal">
                            <div className="glass-obsidian rounded-2xl p-4 border-zinc-900 flex flex-col justify-center">
                                <div className="flex items-center gap-2 text-zinc-500 mb-1">
                                    <Activity className="w-3.5 h-3.5 text-amber-500" />
                                    <span className="text-[9px] font-bold uppercase tracking-wider">Power</span>
                                </div>
                                <span className="font-outfit text-lg md:text-2xl font-black text-white">{activeSlide.specs.horsepower} <span className="text-xs text-amber-500">HP</span></span>
                            </div>

                            <div className="glass-obsidian rounded-2xl p-4 border-zinc-900 flex flex-col justify-center">
                                <div className="flex items-center gap-2 text-zinc-500 mb-1">
                                    <Gauge className="w-3.5 h-3.5 text-amber-500" />
                                    <span className="text-[9px] font-bold uppercase tracking-wider">Top Speed</span>
                                </div>
                                <span className="font-outfit text-lg md:text-2xl font-black text-white">{activeSlide.specs.speed} <span className="text-xs text-amber-500">km/h</span></span>
                            </div>

                            <div className="glass-obsidian rounded-2xl p-4 border-zinc-900 flex flex-col justify-center">
                                <div className="flex items-center gap-2 text-zinc-500 mb-1">
                                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                                    <span className="text-[9px] font-bold uppercase tracking-wider">0 - 100</span>
                                </div>
                                <span className="font-outfit text-lg md:text-2xl font-black text-white">{activeSlide.specs.acceleration}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation and Indicators Overlay */}
            <div className="absolute bottom-12 left-6 lg:left-24 right-6 lg:right-24 z-30 flex flex-col sm:flex-row items-center justify-between gap-6">
                {/* Manual Slide Dots */}
                <div className="flex items-center gap-3">
                    {slides.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => changeSlide(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                idx === currentSlide ? 'w-8 bg-amber-500' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                            }`}
                        />
                    ))}
                </div>

                {/* Left/Right Buttons & Numeric Counter */}
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-4 text-xs font-mono text-zinc-500">
                        <span>0{currentSlide + 1}</span>
                        <div className="w-16 h-[1px] bg-zinc-800 relative">
                            <div
                                className="absolute top-0 h-full bg-amber-500 transition-all duration-300"
                                style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
                            />
                        </div>
                        <span>0{slides.length}</span>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={prevSlide}
                            className="bg-zinc-950/80 border border-zinc-900 hover:border-amber-500/40 text-white p-3.5 rounded-xl transition-all active:scale-95"
                        >
                            <ChevronLeft className="w-4 h-4 text-amber-500" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="bg-zinc-950/80 border border-zinc-900 hover:border-amber-500/40 text-white p-3.5 rounded-xl transition-all active:scale-95"
                        >
                            <ChevronRight className="w-4 h-4 text-amber-500" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}