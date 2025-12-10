import { motion } from "framer-motion"

export const CarIllustration = () => (
    <svg viewBox="0 0 200 120" className="w-full h-full text-primary/20">
        <motion.path
            d="M10,70 L30,70 L40,40 L160,40 L170,70 L190,70 A10,10 0 0,1 200,80 L200,100 A5,5 0 0,1 195,105 L185,105 A15,15 0 0,1 155,105 L45,105 A15,15 0 0,1 15,105 L5,105 A5,5 0 0,1 0,100 L0,80 A10,10 0 0,1 10,70 Z"
            fill="currentColor"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <motion.circle
            cx="45"
            cy="105"
            r="12"
            fill="currentColor"
            className="text-primary"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
        />
        <motion.circle
            cx="155"
            cy="105"
            r="12"
            fill="currentColor"
            className="text-primary"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
        />
        <motion.path
            d="M50,45 L150,45"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary/50"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
        />
    </svg>
)

export const PointsIllustration = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.circle
            cx="50"
            cy="50"
            r="40"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            className="text-primary/20"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 1 }}
        />
        <motion.path
            d="M35,50 L45,60 L65,40"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            className="text-primary"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
        />
        <motion.circle
            cx="50"
            cy="10"
            r="4"
            className="text-primary"
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
        />
    </svg>
)

export const RoadIllustration = () => (
    <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible">
        <motion.path
            d="M0,80 C50,80 50,20 100,20 C150,20 150,80 200,80"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-primary/20"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.circle
            r="6"
            fill="currentColor"
            className="text-primary"
        >
            <animateMotion
                path="M0,80 C50,80 50,20 100,20 C150,20 150,80 200,80"
                dur="4s"
                repeatCount="indefinite"
                rotate="auto"
            />
        </motion.circle>
    </svg>
)
