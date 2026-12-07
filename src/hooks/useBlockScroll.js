import { useEffect } from "react"

export const useBlockScroll = (active) => {
    useEffect(() => {
        document.body.style.overflow = active ? "hidden" : "auto"

        return () => {
            document.body.style.overflow = "auto"
        }
    }, [active])
}