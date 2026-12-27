import { AnimateIn } from "./AnimateIn";
import { PhotoCarouselBg } from "./PhotoCarouselBg";
import { Clock, Users, Package } from "lucide-react";
import { BUSINESS } from "../lib/site";

const schoolWhatsappURL = `https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}&text=${encodeURIComponent(
    "¡Hola Mawida! Quiero consultar por la Escuela de Kayak."
)}`;

const bgPhotos = [
    { src: "/gallery/kayak-pov.jpg", alt: "Vista en primera persona remando en el lago Moquehue" },
    { src: "/gallery/kayak-grupo.jpg", alt: "Grupo de alumnos practicando kayak junto a la costa" },
    { src: "/gallery/kayak-vista-lago.jpg", alt: "Remando en el lago Moquehue con el chaleco de Mawida", position: "center 70%" },
];

const chips = [
    { icon: Clock, text: "Dic · Ene · Feb", bg: "bg-sol/25" },
    { icon: Users, text: "Desde los 12 años", bg: "bg-cielo/25" },
    { icon: Package, text: "Equipo incluido", bg: "bg-tierra/25" },
];

export function School() {
    return (
        <section id="escuela" className="relative py-24 md:py-32 overflow-hidden">
            <PhotoCarouselBg photos={bgPhotos} className="absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-lago-noche/55 via-lago-noche/45 to-lago-noche/85" />

            <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
                <AnimateIn>
                    <h2 className="font-kg text-4xl md:text-6xl text-white mb-4 [text-shadow:0_2px_18px_rgba(2,20,30,0.55)]">
                        Escuela de Kayak
                    </h2>
                    <p className="text-white/85 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10">
                        Clases teóricas y prácticas en el lago Moquehue. Aprendé técnicas de palada, seguridad en agua y navegación, sin importar tu nivel.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
                        {chips.map(({ icon: Icon, text, bg }) => (
                            <div key={text} className={`flex items-center gap-1.5 ${bg} rounded-full px-4 py-2`}>
                                <Icon size={14} className="text-white shrink-0" />
                                <span className="text-xs font-semibold text-white">{text}</span>
                            </div>
                        ))}
                    </div>

                    <a
                        href={schoolWhatsappURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-sol hover:bg-sol/80 text-lago-noche px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-tierra/30 hover:-translate-y-0.5 text-sm tracking-wide"
                    >
                        Consultar cupos disponibles
                    </a>
                </AnimateIn>
            </div>
        </section>
    );
}
