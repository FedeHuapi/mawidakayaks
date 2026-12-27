"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface Photo {
    src: string;
    alt: string;
    /** Posición del encuadre dentro del recorte (CSS object-position).
     *  Por defecto "center". Subir el valor vertical (ej. "center 75%")
     *  muestra más de la parte de abajo de la foto. */
    position?: string;
}

interface PhotoCarouselBgProps {
    photos: Photo[];
    intervalMs?: number;
    className?: string;
}

export function PhotoCarouselBg({ photos, intervalMs = 5000, className }: PhotoCarouselBgProps) {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (photos.length < 2) return;
        const t = setInterval(() => setCurrent((c) => (c + 1) % photos.length), intervalMs);
        return () => clearInterval(t);
    }, [photos.length, intervalMs]);

    return (
        <div className={className}>
            {photos.map(({ src, alt, position }, i) => (
                <Image
                    key={src}
                    src={src}
                    alt={alt}
                    fill
                    className="object-cover transition-opacity duration-[1500ms] ease-in-out"
                    style={{ opacity: i === current ? 1 : 0, objectPosition: position ?? "center" }}
                    sizes="100vw"
                />
            ))}
        </div>
    );
}
