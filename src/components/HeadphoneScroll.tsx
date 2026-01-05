"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";

const FRAME_COUNT = 60;

// Helper to construct image URL
// Updated to match the renamed files in public/frames/
const getImageUrl = (index: number) => {
    const paddedIndex = String(index).padStart(3, "0");
    return `/frames/frame_${paddedIndex}.jpg`;
};

export default function HeadphoneScroll() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Track loading progress
    const [loadedCount, setLoadedCount] = useState(0);

    // Scroll binder
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Preload images
    useEffect(() => {
        let loaded = 0;
        const imgs: HTMLImageElement[] = [];

        const preloadImages = async () => {
            const promises = [];

            for (let i = 0; i < FRAME_COUNT; i++) {
                const img = new Image();
                img.src = getImageUrl(i);
                promises.push(
                    new Promise<void>((resolve) => {
                        img.onload = () => {
                            loaded++;
                            setLoadedCount(loaded);
                            resolve();
                        };
                        img.onerror = () => {
                            console.error(`Failed to load frame ${i} at ${img.src}`);
                            // Resolve anyway to avoid blocking the app
                            resolve();
                        };
                    })
                );
                imgs.push(img);
            }

            await Promise.all(promises);
            setImages(imgs);
            setIsLoading(false);
        };

        preloadImages();
    }, []);

    // Draw frame function with high-DPI support
    const renderFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];

        // High-DPI canvas setup
        const dpr = window.devicePixelRatio || 1;
        const width = window.innerWidth;
        const height = window.innerHeight;

        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
        }

        // "Cover" fit logic (fills screen completely)
        const imgRatio = img.width / img.height;
        const screenRatio = width / height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (screenRatio > imgRatio) {
            // Screen is wider - fit to width
            drawWidth = width;
            drawHeight = img.height * (width / img.width);
            offsetX = 0;
            offsetY = (height - drawHeight) / 2;
        } else {
            // Screen is taller - fit to height
            drawHeight = height;
            drawWidth = img.width * (height / img.height);
            offsetX = (width - drawWidth) / 2;
            offsetY = 0;
        }

        // Scale context for high DPI
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);

        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }, [images]);

    // Initial draw
    useEffect(() => {
        if (!isLoading && images.length > 0) {
            renderFrame(0);
        }
    }, [isLoading, images, renderFrame]);

    // Handle scroll updates
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (isLoading || images.length === 0) return;

        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(latest * FRAME_COUNT)
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    return (
        <div ref={containerRef} className="h-[400vh] w-full relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center z-50 text-white bg-black">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                            <p className="text-sm font-light tracking-widest uppercase animate-pulse">
                                Loading Experience {Math.round((loadedCount / FRAME_COUNT) * 100)}%
                            </p>
                        </div>
                    </div>
                )}
                <canvas ref={canvasRef} className="w-full h-full block" />
            </div>
        </div>
    );
}
