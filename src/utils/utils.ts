// Definir los tipos de las funciones
export const navVariants = {
    hidden: {
      opacity: 0,
      y: -50,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 140,
      },
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 80,
        delay: 1,
      },
    },
  };
  
  export const slideIn = (
    direction: 'left' | 'right' | 'up' | 'down',
    type: 'spring' | 'tween',
    delay: number,
    duration: number
  ) => ({
    hidden: {
      x: direction === 'left' ? '-100%' : direction === 'right' ? '100%' : 0,
      y: direction === 'up' ? '100%' : direction === 'down' ? '100%' : 0,
    },
    show: {
      x: 0,
      y: 0,
      transition: {
        type,
        delay,
        duration,
        ease: 'easeOut' as const,
      },
    },
  });
  
  export const staggerContainer = (
    staggerChildren: number,
    delayChildren: number
  ) => ({
    hidden: {},
    show: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  });
  
  export const textVariant = (delay: number) => ({
    hidden: {
      y: 50,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        duration: 1.25,
        delay,
      },
    },
  });
  
  export const textContainer = {
    hidden: {
      opacity: 0,
    },
    show: (i: number = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: i * 0.1 },
    }),
  };
  
  export const textVariant2 = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'tween' as const,
        ease: 'easeOut' as const,
      },
    },
  };
  
  export const fadeIn = (
    direction: 'left' | 'right' | 'up' | 'down',
    type: 'spring' | 'tween',
    delay: number,
    duration: number
  ) => ({
    hidden: {
      x: direction === 'left' ? 24 : direction === 'right' ? -24 : 0,
      y: direction === 'up' ? 24 : direction === 'down' ? -24 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type,
        delay,
        duration,
        ease: 'easeOut' as const,
      },
    },
  });
  
  export const planetVariants = (direction: 'left' | 'right') => ({
    hidden: {
      x: direction === 'left' ? '-100%' : '100%',
      rotate: 120,
    },
    show: {
      x: 0,
      rotate: 0,
      transition: {
        type: 'spring' as const,
        duration: 1.8,
        delay: 0.5,
      },
    },
  });
  
  export const zoomIn = (delay: number, duration: number) => ({
    hidden: {
      scale: 0,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'tween' as const,
        delay,
        duration,
        ease: 'easeOut' as const,
      },
    },
  });
  
  export const footerVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 140,
      },
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 80,
        delay: 0.5,
      },
    },
  };
  