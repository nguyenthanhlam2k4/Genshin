import { motion } from "framer-motion"

const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {Array.from({ length: 28 }).map((_, i) => {
        const size = Math.random() * 3.5 + 1.5
        const duration = Math.random() * 6 + 7
        const delay = Math.random() * 2
        const x = Math.random() * 100
        const drift = Math.random() * 80 - 40

        const isGold = Math.random() > 0.65

        return (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              left: `${x}%`,
              bottom: "0%",
              background: isGold
                ? "rgba(255,235,170,1)"
                : "rgba(210,245,255,1)",

              boxShadow: isGold
                ? `
                  0 0 10px rgba(255,235,170,1),
                  0 0 24px rgba(255,215,120,0.9),
                  0 0 48px rgba(255,200,80,0.6)
                `
                : `
                  0 0 10px rgba(210,245,255,1),
                  0 0 24px rgba(170,225,255,0.9),
                  0 0 48px rgba(120,200,255,0.6)
                `,

              filter: "blur(0.6px) brightness(1.4)",
            }}
            initial={{ y: 120, opacity: 0 }}
            animate={{
              y: "-140vh",
              x: drift,
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        )
      })}
    </div>
  )
}

export default FloatingParticles
