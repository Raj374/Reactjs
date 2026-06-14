type cardPropsType = {
    title: string;
    description: string;
    image: string;
}

export default function Card({ title, description, image }: cardPropsType) {
    return (
        <div className="group relative max-w-sm w-full sm:w-[360px] glass-obsidian-gold rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(217,119,6,0.15)] flex flex-col justify-between h-[450px]">
            {/* Top Zooming Image Container */}
            <div className="relative h-52 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10" />
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span className="absolute top-4 left-4 z-20 px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] bg-amber-500 text-zinc-950 rounded-lg shadow-md">
                    Spec Tech
                </span>
            </div>

            {/* Content Section */}
            <div className="p-8 flex flex-col justify-between flex-grow relative z-20">
                <div>
                    {/* Glowing active bar */}
                    <div className="w-10 h-[2px] bg-gradient-to-r from-amber-500 to-yellow-400 mb-6 rounded-full transition-all duration-500 group-hover:w-20" />

                    <h5 className="mb-3 font-outfit text-2xl font-black italic tracking-tight text-white group-hover:text-amber-400 transition-colors duration-300 uppercase leading-none">
                        {title}
                    </h5>

                    <p className="text-zinc-400 text-sm leading-relaxed font-medium line-clamp-3">
                        {description}
                    </p>
                </div>

                {/* Floating "Explore" bar */}
                <div className="mt-4 flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-[0.25em] opacity-80 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">
                    Explore Details
                    <span className="text-sm">→</span>
                </div>
            </div>

            {/* Bottom Metallic Accent Indicator */}
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </div>
    );
}