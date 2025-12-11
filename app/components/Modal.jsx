"use client"
import { useRouter } from "next/navigation";
import { useRef, useCallback, useEffect } from "react";
export default function Modal({ children }) {
    const overlay = useRef()
    const wrapper = useRef()
    const router = useRouter()

    const onDismis = useCallback(() => {
        router.back()
    }, [router])


    const onClick = useCallback((e) => {
        if ((e.target === overlay.current || e.target === wrapper.current) && onDismis) {
            onDismis()
        }
    }, [onDismis, overlay, wrapper])

    const onKeyDown = useCallback((e) => {
        if (e.key.toLowerCase() !== "escape") {
            return
        } else {
            onDismis()
        }
    }, [onDismis])
    useEffect(() => {
        document.addEventListener("keydown", onKeyDown)
        return () => document.removeEventListener("keydown", onKeyDown)
    }, [onKeyDown])

    return (
        <div ref={overlay} onClick={onClick} className="fixed inset-0 z-10 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div ref={wrapper} className="w-[90%] sm:w-10/12 md:w-8/12 lg:w-1/2 max-w-3xl">
                <div className=" ">
                    {children}
                </div>
            </div>
        </div>
    );
}
