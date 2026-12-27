import { BookingCard } from './BookingCard';
import { AnimateIn } from './AnimateIn';

const expeditions = [
    {
        id: 1,
        slug: "expedicion-isla-lepen",
        name: "Isla Lepén",
        duration: "1:30 h",
        description: "Remada tranquila hasta la isla, ideal para la primera salida",
        audience: "Familias y principiantes · sin experiencia previa",
        badge: "Principiantes",
        photo: "/gallery/kayak-duo-reflejo.jpg",
    },
    {
        id: 2,
        slug: "expedicion-isla-y-mates",
        name: "Isla y Mates",
        duration: "3 h",
        description: "Vuelta a la Isla Lepén, con parada para unos mates",
        audience: "La más elegida · parejas y amigos",
        badge: "Más elegida",
        photo: "/gallery/kayak-aerea.jpg",
    },
    {
        id: 3,
        slug: "expedicion-full-day",
        name: "Full Day",
        duration: "6 h",
        description: "De Isla Lepén al Arroyo El Blanco, con almuerzo incluido",
        audience: "Para quienes buscan el día completo",
        badge: "Experiencia completa",
        photo: "/gallery/kayak-pov-remo.jpg",
    },
];

export function Bookings() {
    return (
        <div id="expediciones" className="relative pt-14 pb-28 md:py-28 overflow-hidden bg-lago">
            {/* Foto fija (no video): liviana y sin sorpresas de carga en celular.
                En mobile se limita a una franja tipo banner (más alta, con fundido corto)
                para que se vea bien antes de pasar a las tarjetas; en desktop cubre toda la sección */}
            <div className="absolute inset-x-0 top-0 h-[210vh] md:bottom-0 md:h-auto">
                <div className="absolute inset-0 bg-cover bg-center bg-[url('/gallery/bookings-bg-mobile-poster.jpg')] md:bg-[url('/gallery/bookings-bg-poster.jpg')]" />
                <div className="absolute inset-0 bg-lago-noche/40" />
                {/* La foto se disuelve hacia su propio color de agua (#5D776B), que sigue siendo el fondo de FAQ */}
                <div
                    className="absolute inset-x-0 bottom-0 h-40 md:h-48"
                    style={{
                        background: "linear-gradient(to bottom, transparent 0%, var(--color-lago-profundo) 45%, var(--color-lago) 100%)",
                    }}
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4">
                <AnimateIn className="text-center mb-8 md:mb-14">
                    <h2 className="font-kg text-4xl md:text-5xl text-white mb-4">Elegí tu aventura</h2>
                    <div className="w-16 h-px bg-white/25 mx-auto mb-4" />
                    <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed mb-3">
                        Salidas guiadas por los lagos más hermosos de la Patagonia
                    </p>
                    <p className="text-white/50 text-xs tracking-wide">
                        Grupos reducidos (máx. 8 personas) · condiciones verificadas antes de cada salida
                    </p>
                </AnimateIn>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start max-w-5xl mx-auto">
                    {expeditions.map((exp, i) => (
                        <AnimateIn key={exp.id} delay={i * 120}>
                            <BookingCard exp={exp} />
                        </AnimateIn>
                    ))}
                </div>
            </div>
        </div>
    );
}
