import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"

type Props = {
    name: string;
}

export function AuthenticateButton({ name }: Props) {
    return (
    <motion.button
    type="submit"
    whileHover={{ scale: 1.005 }}
    whileTap={{ scale: 0.99 }}
    className="relative w-full flex items-center justify-center gap-3 mt-2"
    style={{
        background: '#fff',
        color: '#0A0A0B',
        padding: '16px 20px',
        borderRadius: '2px',
        fontSize: '0.7rem',
        fontWeight: 900,
        letterSpacing: '0.28em',
        boxShadow: '0 0 0 1px rgba(255,255,255,0.1), 0 20px 40px -10px rgba(88,166,255,0.3)',
    }}
    >
    {name}
    <ArrowRight size={14} strokeWidth={2.5} />
    </motion.button>
    )
}
