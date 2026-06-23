"use client";

import { useState } from "react";
import { carBrand, carColor, carFuel, formCarDataType, getCarImage } from "../utils/type";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { 
    Cpu, 
    Gauge, 
    Activity, 
    Calendar, 
    DollarSign, 
    ArrowLeft, 
    Sparkles, 
    Eye 
} from "lucide-react";

// Map colors to hex values for rendering swatches
const colorHexMap: Record<string, string> = {
    "Black": "#18181b",
    "White": "#f4f4f5",
    "Yellow": "#f59e0b",
    "Red": "#e11d48",
    "Green": "#0f766e",
    "Custom": "linear-gradient(45deg, #fb7185, #f59e0b, #38bdf8)"
};

export default function AddCar() {
    const router = useRouter();
    const [formCarData, setFormCarData] = useState<formCarDataType>({
        id: Math.floor(Math.random() * 100000),
        carName: "",
        carModel: "",
        carPrice: 0,
        carBrand: "",
        carColor: [],
        carFuel: "",
        carImage: "",
        carYear: 2026,
        carHorsepower: 650,
        carSpeed: 320
    });

    const [errorForm, setErrorForm] = useState<any>({});

    const onHandleChange = (event: any) => {
        const { name, value } = event.target;
        setFormCarData(carData => ({
            ...carData,
            [name]: (name === 'carPrice' || name === 'carYear' || name === 'carHorsepower' || name === 'carSpeed') 
                ? Number(value) 
                : value
        }));
    };

    const onColorToggle = (color: string) => {
        setFormCarData(carData => {
            const exists = carData.carColor.includes(color);
            const updatedColors = exists 
                ? carData.carColor.filter(c => c !== color) 
                : [...carData.carColor, color];
            return {
                ...carData,
                carColor: updatedColors
            };
        });
    };

    const validation = () => {
        const error: any = {};
        if (!formCarData.carName.trim()) error.carName = "Car name is required";
        if (!formCarData.carModel.trim()) error.carModel = "Model variant is required";
        if (!formCarData.carPrice || formCarData.carPrice <= 0) error.carPrice = "Valid market price is required";
        if (!formCarData.carBrand) error.carBrand = "Select brand";
        if (formCarData.carColor.length === 0) error.carColor = "Pick at least one finish";
        if (!formCarData.carFuel) error.carFuel = "Select fuel config";

        setErrorForm(error);
        return Object.keys(error).length === 0;
    };

    const onSubmit = (event: any) => {
        event.preventDefault();
        if (!validation()) {
            toast.error("Please resolve configuration issues.");
            return;
        }

        const savedCars = localStorage.getItem('cars');
        const allCarsList = savedCars ? JSON.parse(savedCars) : [];
        const finalCar = {
            ...formCarData,
            carYear: formCarData.carYear || 2026,
            carHorsepower: formCarData.carHorsepower || 650,
            carSpeed: formCarData.carSpeed || 320
        };

        const updated = [...allCarsList, finalCar];
        localStorage.setItem('cars', JSON.stringify(updated));

        toast.success("🚗 Vehicle deployed to inventory hangar!");
        router.push("/viewCar");
    };

    // Fallback image source for the live preview
    const previewImageSrc = getCarImage(formCarData);

    return (
        <div className="min-h-screen bg-[#030303] text-zinc-100 py-16 px-6 relative">
            {/* Ambient Background Lights */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="mx-auto max-w-7xl">
                {/* Back Link */}
                <button
                    onClick={() => router.push('/viewCar')}
                    className="mb-8 flex items-center gap-2 text-zinc-500 hover:text-amber-500 text-xs font-bold uppercase tracking-widest transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </button>

                {/* Header */}
                <div className="mb-12">
                    <span className="text-amber-500 font-outfit text-xs font-black uppercase tracking-[0.3em] block mb-1">Configurator Unit</span>
                    <h1 className="text-4xl md:text-5xl font-outfit font-black italic text-white leading-none uppercase">
                        DEPLOY NEW <span className="text-gradient-gold">CHASSIS</span>
                    </h1>
                </div>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    
                    {/* Left Form Configurator */}
                    <div className="lg:col-span-7">
                        <form onSubmit={onSubmit} className="glass-obsidian-gold rounded-[2.5rem] p-8 md:p-12 space-y-8 relative overflow-hidden">
                            {/* Accent edge highlight */}
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-700" />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Car Name */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Chassis Name</label>
                                    <input
                                        type="text"
                                        name="carName"
                                        value={formCarData.carName}
                                        onChange={onHandleChange}
                                        placeholder="e.g. Supra MKV, Curvv EV"
                                        className={`w-full bg-zinc-950 border ${errorForm.carName ? 'border-rose-600' : 'border-zinc-800'} focus:border-amber-500 rounded-xl px-4 py-3 outline-none transition-all text-sm font-semibold text-white`}
                                    />
                                    {errorForm.carName && <p className="text-rose-500 text-[10px] font-bold tracking-wider uppercase">{errorForm.carName}</p>}
                                </div>

                                {/* Model Variant */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Model/Trim Variant</label>
                                    <input
                                        type="text"
                                        name="carModel"
                                        value={formCarData.carModel}
                                        onChange={onHandleChange}
                                        placeholder="e.g. GR Coupe, Hyper GT"
                                        className={`w-full bg-zinc-950 border ${errorForm.carModel ? 'border-rose-600' : 'border-zinc-800'} focus:border-amber-500 rounded-xl px-4 py-3 outline-none transition-all text-sm font-semibold text-white`}
                                    />
                                    {errorForm.carModel && <p className="text-rose-500 text-[10px] font-bold tracking-wider uppercase">{errorForm.carModel}</p>}
                                </div>

                                {/* Price */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Market Price (USD)</label>
                                    <div className="relative">
                                        <DollarSign className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                        <input
                                            type="number"
                                            name="carPrice"
                                            value={formCarData.carPrice || ""}
                                            onChange={onHandleChange}
                                            placeholder="120000"
                                            className={`w-full bg-zinc-950 border ${errorForm.carPrice ? 'border-rose-600' : 'border-zinc-800'} focus:border-amber-500 rounded-xl pl-9 pr-4 py-3 outline-none transition-all text-sm font-semibold text-white`}
                                        />
                                    </div>
                                    {errorForm.carPrice && <p className="text-rose-500 text-[10px] font-bold tracking-wider uppercase">{errorForm.carPrice}</p>}
                                </div>

                                {/* Manufacturer */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Manufacturer</label>
                                    <select
                                        name="carBrand"
                                        value={formCarData.carBrand}
                                        onChange={onHandleChange}
                                        className={`w-full bg-zinc-950 border ${errorForm.carBrand ? 'border-rose-600' : 'border-zinc-800'} focus:border-amber-500 rounded-xl px-4 py-3 outline-none transition-all text-sm font-semibold text-white cursor-pointer`}
                                    >
                                        <option value="" className="bg-zinc-950">Select Manufacturer</option>
                                        {carBrand.map((brand, i) => <option key={i} value={brand} className="bg-zinc-950">{brand}</option>)}
                                    </select>
                                    {errorForm.carBrand && <p className="text-rose-500 text-[10px] font-bold tracking-wider uppercase">{errorForm.carBrand}</p>}
                                </div>

                                {/* Custom Image URL */}
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Custom Render Image URL (Optional)</label>
                                    <input
                                        type="text"
                                        name="carImage"
                                        value={formCarData.carImage}
                                        onChange={onHandleChange}
                                        placeholder="https://images.unsplash.com/... (falls back to stock brand photo)"
                                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-xl px-4 py-3 outline-none transition-all text-sm font-semibold text-white"
                                    />
                                </div>

                                {/* Year */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Chassis Year</label>
                                    <input
                                        type="number"
                                        name="carYear"
                                        value={formCarData.carYear || ""}
                                        onChange={onHandleChange}
                                        placeholder="2026"
                                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-xl px-4 py-3 outline-none transition-all text-sm font-semibold text-white"
                                    />
                                </div>

                                {/* Power HP */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Horsepower Rating (HP)</label>
                                    <input
                                        type="number"
                                        name="carHorsepower"
                                        value={formCarData.carHorsepower || ""}
                                        onChange={onHandleChange}
                                        placeholder="650"
                                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-xl px-4 py-3 outline-none transition-all text-sm font-semibold text-white"
                                    />
                                </div>

                                {/* Top Speed */}
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Top Speed (km/h)</label>
                                    <input
                                        type="number"
                                        name="carSpeed"
                                        value={formCarData.carSpeed || ""}
                                        onChange={onHandleChange}
                                        placeholder="320"
                                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-xl px-4 py-3 outline-none transition-all text-sm font-semibold text-white"
                                    />
                                </div>
                            </div>

                            {/* Color Selection (Visual swatches) */}
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Available Exterior Finishes</label>
                                <div className="flex flex-wrap gap-4">
                                    {carColor.map((color) => {
                                        const isSelected = formCarData.carColor.includes(color);
                                        const swatchBg = colorHexMap[color] || "#52525b";
                                        return (
                                            <button
                                                key={color}
                                                type="button"
                                                onClick={() => onColorToggle(color)}
                                                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                                                    isSelected 
                                                        ? "bg-amber-500/10 border-amber-500 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]" 
                                                        : "bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300"
                                                }`}
                                            >
                                                <span 
                                                    className="w-3.5 h-3.5 rounded-full border border-zinc-950/40"
                                                    style={{ background: swatchBg }}
                                                />
                                                {color}
                                            </button>
                                        );
                                    })}
                                </div>
                                {errorForm.carColor && <p className="text-rose-500 text-[10px] font-bold tracking-wider uppercase">{errorForm.carColor}</p>}
                            </div>

                            {/* Fuel Configuration */}
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Propulsion Layout</label>
                                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                                    {carFuel.map((fuel) => {
                                        const isSelected = formCarData.carFuel === fuel;
                                        return (
                                            <button
                                                key={fuel}
                                                type="button"
                                                onClick={() => setFormCarData(d => ({ ...d, carFuel: fuel }))}
                                                className={`py-3.5 rounded-xl border text-[10px] font-black tracking-widest text-center uppercase transition-all cursor-pointer ${
                                                    isSelected 
                                                        ? "bg-amber-500 border-amber-500 text-zinc-950 shadow-[0_0_15px_rgba(245,158,11,0.25)]" 
                                                        : "bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700"
                                                }`}
                                            >
                                                {fuel}
                                            </button>
                                        );
                                    })}
                                </div>
                                {errorForm.carFuel && <p className="text-rose-500 text-[10px] font-bold tracking-wider uppercase">{errorForm.carFuel}</p>}
                            </div>

                            {/* Submit */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full py-5 bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-zinc-950 font-outfit text-sm font-black uppercase tracking-[0.25em] rounded-2xl shadow-xl transition-all active:scale-[0.98] btn-glow-gold cursor-pointer"
                                >
                                    Deploy To Telemetry Database
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Right Live Preview Card */}
                    <div className="lg:col-span-5 flex flex-col justify-start">
                        <div className="sticky top-28 space-y-6">
                            <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-zinc-500 uppercase">
                                <Eye className="w-4 h-4 text-amber-500" />
                                Real-Time Configurator Preview
                            </div>

                            {/* Preview Card Body */}
                            <div className="glass-obsidian-gold rounded-[2.5rem] overflow-hidden border-zinc-800 shadow-2xl relative">
                                {/* Edge accent */}
                                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500 to-yellow-600" />

                                {/* Image Section */}
                                <div className="relative h-60 w-full overflow-hidden bg-zinc-950">
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10" />
                                    <img
                                        src={previewImageSrc}
                                        alt="Chassis Preview"
                                        className="w-full h-full object-cover transition-all duration-700"
                                    />
                                    {/* Top tags */}
                                    <div className="absolute top-6 left-6 z-20 flex gap-2">
                                        <span className="px-2.5 py-1 text-[8px] font-black uppercase tracking-wider bg-amber-500 text-zinc-950 rounded-lg">
                                            {formCarData.carBrand || "UNSPECIFIED"}
                                        </span>
                                        <span className="px-2.5 py-1 text-[8px] font-black uppercase tracking-wider bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg flex items-center gap-1">
                                            <Calendar className="w-2.5 h-2.5 text-amber-500" />
                                            {formCarData.carYear || 2026}
                                        </span>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="p-8 space-y-6">
                                    <div>
                                        <h3 className="font-outfit text-2xl font-black italic uppercase text-white tracking-tight">
                                            {formCarData.carName || "Prototype-X"}
                                        </h3>
                                        <span className="block text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">
                                            Variant: {formCarData.carModel || "Unfinished Spec"}
                                        </span>
                                    </div>

                                    {/* Mid section stats */}
                                    <div className="grid grid-cols-3 gap-4 border-y border-zinc-900 py-5">
                                        <div>
                                            <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest block mb-0.5">Propulsion</span>
                                            <span className="text-xs font-black uppercase text-amber-500">{formCarData.carFuel || "N/A"}</span>
                                        </div>
                                        <div>
                                            <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest block mb-0.5">Power Spec</span>
                                            <span className="text-xs font-black text-white">{formCarData.carHorsepower || 650} HP</span>
                                        </div>
                                        <div>
                                            <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest block mb-0.5">Max Speed</span>
                                            <span className="text-xs font-black text-white">{formCarData.carSpeed || 320} km/h</span>
                                        </div>
                                    </div>

                                    {/* Color Dots */}
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Active Finishes</span>
                                            <div className="flex gap-2">
                                                {formCarData.carColor.length > 0 ? (
                                                    formCarData.carColor.map(color => (
                                                        <div 
                                                            key={color} 
                                                            className="w-3.5 h-3.5 rounded-full border border-zinc-800"
                                                            style={{ background: colorHexMap[color] || "#52525b" }}
                                                            title={color}
                                                        />
                                                    ))
                                                ) : (
                                                    <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">No Finishes Selected</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest block mb-0.5">Valuation</span>
                                            <span className="text-xl font-black text-white italic tracking-tight">
                                                ${formCarData.carPrice ? formCarData.carPrice.toLocaleString() : "0"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}