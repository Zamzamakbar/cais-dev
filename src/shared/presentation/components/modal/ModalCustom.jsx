import React, { useRef, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Icon } from "@iconify/react";


const ModalCustom = ({ isOpen, children,onClose, initialPosition = { x: 0, y: 0 } ,className}) => {
  const modalRef = useRef(null);
  const controls = useAnimation();

  useEffect(() => {
    if (isOpen && modalRef.current) {
      controls.start({
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        transition: {
          type: "spring",
          stiffness: 200,
          damping: 20,
          duration: 0.5,
        },
      });
    }
  }, [isOpen, controls]);

  if (!isOpen) return null;

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.5,
      x: initialPosition.x,
      y: initialPosition.y,
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
    },
  };

  return (
    <div className="fixed inset-0 bg-gray-100/40 bg-opacity-50 flex items-center justify-center z-50">
      <motion.div
        ref={modalRef}
        className={`bg-white dark:bg-gray-800 p-6 border-2 border-gray-500 rounded-xl ${className}`}
        variants={modalVariants}
        initial="hidden"
        animate={controls}
        onAnimationComplete={() => {}}
      >
       
        {children}
      </motion.div>
    </div>
  );
};

export default ModalCustom;