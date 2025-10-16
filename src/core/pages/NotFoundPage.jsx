import { Link } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { useEffect } from "react";


function NotFoundPage() {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      opacity: [0, 1, 0],
      scale: [0, 1.5, 0],
      transition: { duration: 1.5, repeat: Infinity, repeatDelay: 5 },
    });
  }, [controls]);

  const iconVariants = {
    hover: { scale: 1.2, rotate: 15, transition: { duration: 0.3 } },
    tap: { scale: 0.9, rotate: -15, transition: { duration: 0.2 } },
  };

  const buttonVariants = {
    hover: { scale: 1.1, boxShadow: "0 0 15px rgba(99, 102, 241, 0.7)", transition: { duration: 0.3 } },
    tap: { scale: 0.95, transition: { duration: 0.2 } },
  };

  return (
    <>
      
        <title>404 - Not Found Page</title>
      
      <div className="flex h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 px-6 text-center relative overflow-hidden">
        {/* Dynamic Background Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-indigo-500/30 rounded-full"
            style={{
              width: `${Math.random() * 30 + 10}px`,
              height: `${Math.random() * 30 + 10}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{ y: [0, -50, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, repeatType: "reverse" }}
          />
        ))}

        {/* Confetti Effect */}
        <motion.div
          className="absolute w-full h-full pointer-events-none"
          animate={controls}
        >
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-primary rounded-full"
              style={{
                width: `${Math.random() * 10 + 5}px`,
                height: `${Math.random() * 10 + 5}px`,
                top: "50%",
                left: `${Math.random() * 100}%`,
              }}
              animate={{ y: [-200, 0], x: Math.random() * 200 - 100, opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, delay: i * 0.02 }}
            />
          ))}
        </motion.div>

        {/* Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
          className="mb-6"
          whileHover={iconVariants.hover}
          whileTap={iconVariants.tap}
        >
          <AlertTriangle className="h-24 w-24 text-primary animate-pulse" strokeWidth={2} />
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-7xl font-extrabold text-primary drop-shadow-lg"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
        >
          404
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          className="mt-4 text-2xl font-semibold text-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, type: "spring", stiffness: 100 }}
        >
          Halaman tidak ditemukan
        </motion.h2>

        {/* Description */}
        <motion.p
          className="mt-4 max-w-md text-gray-600 text-base md:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, type: "spring", stiffness: 100 }}
        >
          Sepertinya kamu tersesat di dunia digital! Kembali ke dashboard utama.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="mt-8 flex gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, type: "spring", stiffness: 100 }}
        >
          <motion.a
            href="/"
            className="rounded-lg bg-primary px-4 py-2 text-white text-md font-medium shadow-lg hover:bg-indigo-700 transition-all duration-300"
            initial="initial"
            whileHover={buttonVariants.hover}
            whileTap={buttonVariants.tap}
          >
            Kembali ke Dashboard
          </motion.a>
        </motion.div>
      </div>
    </>
  );
}

export default NotFoundPage;