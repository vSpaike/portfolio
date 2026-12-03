import { motion } from "framer-motion"
import type { ReactNode } from "react"

type TransitionProps = {
    children: ReactNode
    className?: string
}

function Transition({ children, className }: TransitionProps) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    )
}

export default Transition
