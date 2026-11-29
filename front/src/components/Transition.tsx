import { motion } from "framer-motion"
import type { ReactNode } from "react"

type TransitionProps = {
    children: ReactNode
    className?: string
    direction?: "up" | "right"
}

function Transition({ children, className, direction = "up" }: TransitionProps) {
    const initialOffset = direction === "right" ? { x: "100%" } : { y: 16 }
    const exitOffset = direction === "right" ? { x: "100%" } : { y: -12 }

    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, ...initialOffset }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, ...exitOffset }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
        >
            {children}
        </motion.div>
    )
}

export default Transition
