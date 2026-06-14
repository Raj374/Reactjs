"use client";

import { useState, useEffect } from "react";
import { formCarDataType, getCarImage } from "../utils/type";
import {
    Car,
    Building2,
    Fuel,
    Edit3,
    Trash2,
    Package,
    PlusCircle,
    Gauge,
    Hash,
    Search,
    Grid,
    List,
    DollarSign,
    SlidersHorizontal,
    X,
    Calendar,
    Activity
} from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

// Color mappings for swatches
const colorHexMap: Record<string, string> = {
    "Black": "#18181b",
    "White": "#f4f4f5",
    "Yellow": "#f59e0b",
    "Red": "#e11d48",
    "Green": "#0f766e",
    "Custom": "linear-gradient(45deg, #fb7185, #f59e0b, #38bdf8)"
};

export default function ViewCars() {
    const [allCars, setAllCars] = useState<formCarDataType[]>([]);
    const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
    
    // Filters State
    const [searchQuery, setSearchQuery] = useState("");
    const [filterBrand, setFilterBrand] = useState("");
    const [filterFuel, setFilterFuel] = useState("");
    const [filterMaxPrice, setFilterMaxPrice] = useState(1000000); // 1M default max

    const router = useRouter();

    useEffect(() => {
        const storedCars = localStorage.getItem('cars');
        if (storedCars) {
            const cars = JSON.parse(storedCars);
            setAllCars(cars);
            
            // Set initial range slider max to the actual max price if cars exist
            if (cars.length > 0) {
                const max = Math.max(...cars.map((c: formCarDataType) => c.carPrice), 100000);
                setFilterMaxPrice(max);
            }
        }
    }, []);

    const deleteCar = (id: number) => {
        const deletedCarData = allCars.filter((car) => car.id !== id);
        setAllCars(deletedCarData);
        localStorage.setItem('cars', JSON.stringify(deletedCarData));
        toast.success("⚡ Vehicle decommissioned and removed from hangar.");
    };

    // Filter logic
    const filteredCars = allCars.filter((car) => {
        const matchesSearch = 
            car.carName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            car.carModel.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesBrand = filterBrand === "" || car.carBrand === filterBrand;
        const matchesFuel = filterFuel === "" || car.carFuel === filterFuel;
        const matchesPrice = car.carPrice <= filterMaxPrice;
        
        return matchesSearch && matchesBrand && matchesFuel && matchesPrice;
    });

    const resetFilters = () => {
        setSearchQuery("");
        setFilterBrand("");
        setFilterFuel("");
        if (allCars.length > 0) {
            setFilterMaxPrice(Math.max(...allCars.map(c => c.carPrice), 100000));
        } else {
            setFilterMaxPrice(1000000);
        }
    };

    // Derived Statistics
    const totalAssets = allCars.reduce((sum, car) => sum + Number(car.carPrice), 0);
    const avgHorsepower = allCars.length > 0 
        ? Math.round(allCars.reduce((sum, car) => sum + (car.carHorsepower || 650), 0) / allCars.length)
        : 0;
    const uniqueBrands = new Set(allCars.map(car => car.carBrand)).size;

    return (
        <div className="min-h-screen bg-[#030303] text-zinc-100 py-12 px-6 relative">
            {/* Ambient Background Lights */}
            <div className="absolute top-10 left-1/4 w-[500px] h-[300px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="mx-auto max-w-7xl">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-zinc-900 pb-8">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-amber-500/10 rounded-xl border border-amber-500/20">
                                <Car className="w-5 h-5 text-amber-500" />
                            </div>
                            <span className="text-amber-500 font-outfit text-xs font-black uppercase tracking-[0.3em]">Hangar Management</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-outfit font-black italic text-white leading-none uppercase">
                            FLEET <span className="text-gradient-gold">TElemetry</span>
                        </h1>
                    </div>

                    <div className="flex gap-4">
                        {/* View Mode Switcher */}
                        <div className="bg-zinc-950 border border-zinc-800 p-1.5 rounded-xl flex gap-1 items-center">
                            <button
                                onClick={() => setViewMode("grid")}
                                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                                    viewMode === "grid" 
                                        ? "bg-amber-500 text-zinc-950" 
                                        : "text-zinc-500 hover:text-white"
                                }`}
                                title="Grid View"
                            >
                                <Grid className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setViewMode("table")}
                                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                                    viewMode === "table" 
                                        ? "bg-amber-500 text-zinc-950" 
                                        : "text-zinc-500 hover:text-white"
                                }`}
                                title="Table View"
                            >
                                <List className="w-4 h-4" />
                            </button>
                        </div>

                        <button
                            onClick={() => router.push('/addCar')}
                            className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-zinc-950 px-6 py-3.5 rounded-xl flex items-center gap-2 transition-all font-outfit text-xs font-black uppercase tracking-widest shadow-lg active:scale-95 btn-glow-gold cursor-pointer"
                        >
                            <PlusCircle className="w-4 h-4" /> Deploy Chassis
                        </button>
                    </div>
                </div>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: "Chassis Count", val: allCars.length, icon: Hash, desc: "Total registered prototype units" },
                        { label: "Assets Valuation", val: `$${totalAssets.toLocaleString()}`, icon: DollarSign, desc: "Sum of list valuations" },
                        { label: "Mean Power spec", val: `${avgHorsepower} HP`, icon: Activity, desc: "Mean engine output rating" },
                        { label: "Manufacturers", val: uniqueBrands, icon: Building2, desc: "Unique brand representation" }
                    ].map((stat, i) => (
                        <div key={i} className="glass-obsidian rounded-[2rem] border-zinc-900 p-6 relative overflow-hidden group hover:border-amber-500/20 transition-all duration-300">
                            {/* Accent bottom line */}
                            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500/10 to-yellow-500/10 group-hover:from-amber-500/40 group-hover:to-yellow-500/40 transition-colors" />

                            <div className="flex items-start justify-between">
                                <div className="space-y-1.5">
                                    <p className="text-zinc-500 text-[9px] font-bold uppercase tracking-widest">{stat.label}</p>
                                    <p className="text-2xl font-outfit font-black text-white italic tracking-tight">{stat.val}</p>
                                </div>
                                <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl">
                                    <stat.icon className="w-4 h-4 text-amber-500" />
                                </div>
                            </div>
                            <p className="text-zinc-600 text-[9px] mt-4 font-semibold tracking-wide uppercase">{stat.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Filters Drawer */}
                <div className="glass-obsidian rounded-[2rem] border-zinc-900 p-6 md:p-8 mb-10 space-y-6">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
                        <div className="flex items-center gap-2">
                            <SlidersHorizontal className="w-4 h-4 text-amber-500" />
                            <span className="font-outfit text-xs font-black uppercase tracking-widest text-white">Chassis Filters</span>
                        </div>
                        {(searchQuery || filterBrand || filterFuel || allCars.length > 0) && (
                            <button
                                onClick={resetFilters}
                                className="text-[10px] font-black uppercase tracking-wider text-zinc-500 hover:text-amber-500 flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                                <X className="w-3.5 h-3.5" /> Clear Filters
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {/* Search */}
                        <div className="space-y-2">
                            <label className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">Search Model</label>
                            <div className="relative">
                                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Filter by name, trim..."
                                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-xl pl-9 pr-3 py-2.5 outline-none transition-all text-xs font-semibold text-white"
                                />
                            </div>
                        </div>

                        {/* Brand */}
                        <div className="space-y-2">
                            <label className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">Manufacturer</label>
                            <select
                                value={filterBrand}
                                onChange={(e) => setFilterBrand(e.target.value)}
                                className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-xl px-3 py-2.5 outline-none transition-all text-xs font-semibold text-white cursor-pointer"
                            >
                                <option value="" className="bg-zinc-950">All Brands</option>
                                {Array.from(new Set(allCars.map(c => c.carBrand))).map(brand => (
                                    <option key={brand} value={brand} className="bg-zinc-950">{brand}</option>
                                ))}
                            </select>
                        </div>

                        {/* Fuel */}
                        <div className="space-y-2">
                            <label className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">Fuel Configuration</label>
                            <select
                                value={filterFuel}
                                onChange={(e) => setFilterFuel(e.target.value)}
                                className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-xl px-3 py-2.5 outline-none transition-all text-xs font-semibold text-white cursor-pointer"
                            >
                                <option value="" className="bg-zinc-950">All Propulsion Layouts</option>
                                {Array.from(new Set(allCars.map(c => c.carFuel))).map(fuel => (
                                    <option key={fuel} value={fuel} className="bg-zinc-950">{fuel}</option>
                                ))}
                            </select>
                        </div>

                        {/* Price Range Slider */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-wider text-zinc-400">
                                <span>Max Price Limit</span>
                                <span className="text-amber-500">${filterMaxPrice.toLocaleString()}</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max={allCars.length > 0 ? Math.max(...allCars.map(c => c.carPrice), 100000) : 1000000}
                                step="5000"
                                value={filterMaxPrice}
                                onChange={(e) => setFilterMaxPrice(Number(e.target.value))}
                                className="w-full accent-amber-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                    </div>
                </div>

                {/* Main Content Render */}
                {filteredCars.length > 0 ? (
                    viewMode === "grid" ? (
                        /* Grid View layout */
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredCars.map((car) => {
                                const imageSrc = getCarImage(car);
                                return (
                                    <div key={car.id} className="glass-obsidian-gold rounded-[2rem] overflow-hidden border-zinc-900 shadow-2xl relative hover:-translate-y-1.5 hover:shadow-[0_15px_30px_rgba(245,158,11,0.1)] transition-all duration-300 flex flex-col justify-between h-[480px]">
                                        {/* Image Section */}
                                        <div className="relative h-52 w-full overflow-hidden bg-zinc-950">
                                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10" />
                                            <img
                                                src={imageSrc}
                                                alt={car.carName}
                                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                                            />
                                            {/* Brand Tag */}
                                            <span className="absolute top-4 left-4 z-20 px-2.5 py-1 text-[8px] font-black uppercase tracking-wider bg-amber-500 text-zinc-950 rounded-lg">
                                                {car.carBrand}
                                            </span>
                                            
                                            {/* Action Hover overlay */}
                                            <div className="absolute top-4 right-4 z-20 flex gap-2">
                                                <button
                                                    onClick={() => router.push(`/editCar/${car.id}`)}
                                                    className="p-2 bg-zinc-950/80 border border-zinc-800 hover:border-amber-500 text-amber-500 rounded-xl transition-all cursor-pointer"
                                                    title="Configure Chassis"
                                                >
                                                    <Edit3 className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    onClick={() => deleteCar(car.id)}
                                                    className="p-2 bg-zinc-950/80 border border-zinc-800 hover:border-rose-600 text-rose-500 rounded-xl transition-all cursor-pointer"
                                                    title="Decommission Chassis"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Info Body */}
                                        <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start gap-4">
                                                    <h3 className="font-outfit text-xl font-black italic uppercase text-white tracking-tight leading-none">
                                                        {car.carName}
                                                    </h3>
                                                    <span className="text-sm font-black text-amber-500 italic shrink-0">
                                                        ${Number(car.carPrice).toLocaleString()}
                                                    </span>
                                                </div>
                                                <span className="block text-zinc-500 text-[9px] font-bold uppercase tracking-widest mt-1">
                                                    Variant: {car.carModel}
                                                </span>
                                            </div>

                                            {/* Specs mini-meter */}
                                            <div className="grid grid-cols-3 gap-2 border-y border-zinc-900/60 py-3.5">
                                                <div>
                                                    <span className="text-[7px] font-bold text-zinc-500 uppercase tracking-widest block mb-0.5">Layout</span>
                                                    <span className="text-[10px] font-black uppercase text-zinc-300">{car.carFuel}</span>
                                                </div>
                                                <div>
                                                    <span className="text-[7px] font-bold text-zinc-500 uppercase tracking-widest block mb-0.5">Rating</span>
                                                    <span className="text-[10px] font-black text-zinc-300">{car.carHorsepower || 650} HP</span>
                                                </div>
                                                <div>
                                                    <span className="text-[7px] font-bold text-zinc-500 uppercase tracking-widest block mb-0.5">Max Speed</span>
                                                    <span className="text-[10px] font-black text-zinc-300">{car.carSpeed || 320} km/h</span>
                                                </div>
                                            </div>

                                            {/* Bottom row: colors & details */}
                                            <div className="flex items-center justify-between pt-1">
                                                <div>
                                                    <span className="text-[7px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Color Finishes</span>
                                                    <div className="flex gap-1.5">
                                                        {car.carColor.map(color => (
                                                            <div 
                                                                key={color} 
                                                                className="w-3 h-3 rounded-full border border-zinc-800"
                                                                style={{ background: colorHexMap[color] || "#52525b" }}
                                                                title={color}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-[8px] font-bold uppercase tracking-wider text-zinc-400">
                                                    <Calendar className="w-2.5 h-2.5 text-amber-500" />
                                                    {car.carYear || 2026}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        /* Table View layout */
                        <div className="glass-obsidian rounded-[2.5rem] border-zinc-900 overflow-hidden shadow-2xl">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-zinc-900 bg-zinc-950/40">
                                            {["ID", "Vehicle Model", "Price Valuation", "Manufacturer", "Active Finishes", "Layout Spec", "Actions"].map((head) => (
                                                <th key={head} className="px-8 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-amber-500">{head}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-900/60">
                                        {filteredCars.map((car, index) => (
                                            <tr key={car.id} className="hover:bg-amber-500/[0.01] transition-colors group">
                                                <td className="px-8 py-5 text-zinc-600 font-mono text-xs">#{String(index + 1).padStart(2, '0')}</td>
                                                <td className="px-8 py-5">
                                                    <div>
                                                        <p className="text-zinc-100 font-bold text-sm group-hover:text-amber-500 transition-colors uppercase italic">{car.carName}</p>
                                                        <p className="text-zinc-500 text-[9px] uppercase tracking-widest mt-0.5">{car.carModel} • {car.carYear || 2026}</p>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-5">
                                                    <span className="text-zinc-200 font-black text-sm">${Number(car.carPrice).toLocaleString()}</span>
                                                </td>
                                                <td className="px-8 py-5">
                                                    <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-lg text-[9px] font-black uppercase tracking-wider">
                                                        {car.carBrand}
                                                    </span>
                                                </td>
                                                <td className="px-8 py-5">
                                                    <div className="flex gap-1.5">
                                                        {car.carColor.map((color, i) => (
                                                            <div
                                                                key={i}
                                                                className="w-4 h-4 rounded-full border border-zinc-900 shadow-sm"
                                                                style={{ background: colorHexMap[color] || "#52525b" }}
                                                                title={color}
                                                            />
                                                        ))}
                                                    </div>
                                                </td>
                                                <td className="px-8 py-5">
                                                    <span className="text-zinc-400 text-[10px] font-bold tracking-widest uppercase">
                                                        {car.carFuel} • {car.carHorsepower || 650} HP
                                                    </span>
                                                </td>
                                                <td className="px-8 py-5">
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => router.push(`/editCar/${car.id}`)}
                                                            className="p-2 hover:bg-zinc-900 border border-transparent hover:border-zinc-800 text-amber-500 rounded-xl transition-all cursor-pointer"
                                                        >
                                                            <Edit3 className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => deleteCar(car.id)}
                                                            className="p-2 hover:bg-zinc-900 border border-transparent hover:border-zinc-800 text-rose-500 rounded-xl transition-all cursor-pointer"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )
                ) : (
                    /* Empty state */
                    <div className="glass-obsidian-gold rounded-[2.5rem] p-16 text-center border-zinc-900">
                        <div className="flex flex-col items-center max-w-xs mx-auto">
                            <div className="w-16 h-16 bg-zinc-900 rounded-2xl border border-zinc-800 flex items-center justify-center mb-6">
                                <Package className="w-6 h-6 text-zinc-600" />
                            </div>
                            <h3 className="text-lg font-outfit font-bold text-white mb-2 uppercase">Hangar Empty</h3>
                            <p className="text-zinc-500 text-xs mb-8 leading-relaxed">No custom chassis designs match your current telemetry filters.</p>
                            
                            {allCars.length > 0 ? (
                                <button
                                    onClick={resetFilters}
                                    className="w-full py-3.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 rounded-xl font-outfit text-[10px] font-black tracking-widest transition-all uppercase cursor-pointer"
                                >
                                    Reset Telemetry Filters
                                </button>
                            ) : (
                                <button
                                    onClick={() => router.push('/addCar')}
                                    className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-xl font-outfit text-[10px] font-black tracking-widest transition-all uppercase btn-glow-gold cursor-pointer"
                                >
                                    Configure First Prototype
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}