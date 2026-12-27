"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface ResponsiveVideoBgProps {
    desktopSrc: string;
    mobileSrc: string;
    desktopPoster: string;
    mobilePoster: string;
    className?: string;
    /** true = cargar de inmediato (Hero, siempre visible al entrar).
     *  false (default) = esperar a estar cerca del viewport antes de pedir
     *  el video, para no competir por datos con el video del Hero en
     *  conexiones móviles débiles. */
    priority?: boolean;
}

const MOBILE_QUERY = "(max-width: 767px)";

function subscribe(callback: () => void) {
    const mql = window.matchMedia(MOBILE_QUERY);
    mql.addEventListener("change", callback);
    return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
    return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerSnapshot() {
    return null;
}

export function ResponsiveVideoBg({ desktopSrc, mobileSrc, desktopPoster, mobilePoster, className, priority = false }: ResponsiveVideoBgProps) {
    const isMobile = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [shouldLoad, setShouldLoad] = useState(priority);

    useEffect(() => {
        if (shouldLoad) return;
        const el = containerRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoad(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "600px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [shouldLoad]);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const tryPlay = () => video.play().catch(() => {});
        tryPlay();
        video.addEventListener("loadeddata", tryPlay);
        return () => video.removeEventListener("loadeddata", tryPlay);
    }, [isMobile, shouldLoad]);

    if (isMobile === null) return null;

    const poster = isMobile ? mobilePoster : desktopPoster;

    return (
        <div ref={containerRef} className={className}>
            {shouldLoad ? (
                <video
                    key={isMobile ? "mobile" : "desktop"}
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={poster}
                    className="w-full h-full object-cover"
                >
                    <source src={isMobile ? mobileSrc : desktopSrc} type="video/mp4" />
                </video>
            ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={poster} alt="" className="w-full h-full object-cover" />
            )}
        </div>
    );
}
