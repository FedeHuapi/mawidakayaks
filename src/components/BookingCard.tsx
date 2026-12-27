"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { BUSINESS } from "../lib/site";

interface Expedition {
    id: number;
    slug: string;
    name: string;
    duration: string;
    description: string;
    audience?: string;
    badge?: string;
    photo: string;
}

interface BookingCardProps {
    exp: Expedition;
}

const badgeStyles: Record<string, string> = {
    "Más elegida": "bg-sol text-lago-noche",
    "Principiantes": "bg-cielo/30 text-lago-noche",
    "Experiencia completa": "bg-tierra/30 text-lago-noche",
};

const extraDetails: Record<number, string[]> = {
    1: ["Equipo completo incluido (kayak, remo, chaleco)", "Guía certificado + charla técnica antes de salir", "Seguro y botiquín incluidos"],
    2: ["Parada de 20 minutos con mates", "Podés sumar una picada opcional", "Equipo, guía y seguro incluidos"],
    3: ["Almuerzo incluido en el Arroyo El Blanco", "El recorrido más largo del día", "Equipo, guía y seguro incluidos"],
};

export function BookingCard({ exp }: BookingCardProps) {
    const [showDetails, setShowDetails] = useState(false);
    const badgeClass = exp.badge ? (badgeStyles[exp.badge] ?? "bg-slate-100 text-slate-600") : "";

    const handleReserve = (e: React.MouseEvent) => {
        e.stopPropagation();
        const message = `¡Hola Mawida! Quiero reservar la ${exp.name} (${exp.duration}). ¿Me pasan info de fechas y disponibilidad?`;
        const whatsappURL = `https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}&text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };

    const featured = exp.badge === "Más elegida";

    return (
        <div
            id={exp.slug}
            className={`group relative bg-white rounded-3xl shadow-sm overflow-hidden transition-all duration-300 cursor-pointer h-full flex flex-col ${
                featured ? "border-2 border-sol md:-translate-y-2 shadow-lg shadow-tierra/10" : "border border-slate-100"
            }`}
            onClick={() => setShowDetails((prev) => !prev)}
        >
            {/* Foto */}
            <div className="relative h-52 overflow-hidden">
                <Image
                    src={exp.photo}
                    alt={exp.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                {exp.badge && (
                    <div className="absolute top-4 left-4">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${badgeClass}`}>
                            {featured ? `★ ${exp.badge}` : exp.badge}
                        </span>
                    </div>
                )}
                <div className="absolute bottom-3 right-3">
                    <span className="text-xs font-medium text-white bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        {exp.duration}
                    </span>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-slate-800 leading-tight mb-1">{exp.name}</h3>
                {exp.audience && (
                    <p className="text-tierra text-xs font-semibold mb-2">{exp.audience}</p>
                )}
                <p className="text-slate-500 text-sm mb-4 leading-relaxed">{exp.description}</p>

                {/* Detalles expandibles */}
                <div
                    id={`${exp.slug}-detalles`}
                    aria-hidden={!showDetails}
                    className={`overflow-hidden transition-all duration-300 ${showDetails ? "max-h-60 opacity-100 mb-4" : "max-h-0 opacity-0"}`}
                >
                    <ul className="space-y-1.5 bg-slate-50 rounded-xl p-4">
                        {extraDetails[exp.id]?.map((d) => (
                            <li key={d} className="flex items-start gap-2 text-sm text-slate-600">
                                <span className="text-lago font-bold shrink-0">✓</span>
                                {d}
                            </li>
                        ))}
                    </ul>
                </div>

                <button
                    type="button"
                    aria-expanded={showDetails}
                    aria-controls={`${exp.slug}-detalles`}
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowDetails((prev) => !prev);
                    }}
                    className="self-start text-xs text-slate-500 hover:text-slate-700 mb-4 flex items-center gap-1 cursor-pointer"
                >
                    <ChevronDown size={14} className={`transition-transform duration-200 ${showDetails ? "rotate-180" : ""}`} />
                    {showDetails ? "Menos detalles" : "Ver qué incluye"}
                </button>

                <div className="pt-4 border-t border-slate-100 mt-auto">
                    <button
                        onClick={handleReserve}
                        className="w-full bg-sol hover:bg-sol/80 text-lago-noche font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-300 hover:shadow-md hover:shadow-tierra/30 border border-sol flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                        Reservar {exp.name} →
                    </button>
                </div>
            </div>
        </div>
    );
}
