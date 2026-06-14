"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Compass, Menu, X, ShieldAlert } from "lucide-react";

export default function NavBar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    const navItems = [
        { name: "Home", path: "/" },
        { name: "Add Car", path: "/addCar" },
        { name: "View Car", path: "/viewCar" }
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b border-zinc-900 bg-zinc-950/70 backdrop-blur-xl">
            <nav className="mx-auto max-w-7xl px-6 lg:px-12">
                <div className="flex h-20 items-center justify-between">
                    {/* Futuristic Brand Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="group flex items-center gap-3">
                            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 p-0.5 shadow-lg shadow-amber-950/30 transition-transform group-hover:scale-105">
                                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-zinc-950">
                                    <Compass className="h-5 w-5 text-amber-500 transition-transform duration-500 group-hover:rotate-180" />
                                </div>
                                {/* Glow element */}
                                <div className="absolute inset-0 -z-10 rounded-xl bg-amber-500/20 blur-md transition-opacity group-hover:opacity-100" />
                            </div>
                            <div>
                                <span className="font-outfit text-xl font-black tracking-tight text-white">
                                    APEX<span className="text-gradient-gold italic">MOTORS</span>
                                </span>
                                <span className="block text-[8px] font-bold uppercase tracking-[0.3em] text-zinc-500 leading-none">
                                    Hyper & Luxury
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navItems.map((item) => {
                            const isActive = pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    className={`relative px-5 py-2.5 font-outfit text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                                        isActive 
                                            ? "text-amber-500" 
                                            : "text-zinc-400 hover:text-zinc-100"
                                    }`}
                                >
                                    <span className="relative z-10">{item.name}</span>
                                    {isActive && (
                                        <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-amber-600 to-yellow-400 shadow-[0_1px_10px_rgba(245,158,11,0.5)]" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-amber-500 focus:outline-none p-2 hover:bg-zinc-900/50 rounded-xl transition-colors"
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-6 bg-zinc-950/95 border-t border-zinc-900 animate-in fade-in slide-in-from-top-4 duration-300">
                        <div className="flex flex-col space-y-3 px-4">
                            {navItems.map((item) => {
                                const isActive = pathname === item.path;
                                return (
                                    <Link
                                        key={item.path}
                                        href={item.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`px-4 py-3 rounded-xl font-outfit text-xs font-bold uppercase tracking-[0.22em] transition-all ${
                                            isActive
                                                ? "bg-amber-950/20 text-amber-500 border-l-2 border-amber-500"
                                                : "text-zinc-400 hover:bg-zinc-900/40 hover:text-zinc-100"
                                        }`}
                                    >
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}