'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { BRAND, FEATURES, TOAST } from '@/lib/constants';
import { useMobilePerformanceMode } from '@/components/ui/useMobilePerformanceMode';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobilePerformanceMode = useMobilePerformanceMode();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;

    if (!section || !video) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || mobilePerformanceMode ? ['0%', '0%'] : ['0%', '4%'],
  );
  const contentOpacity = useTransform(scrollYProgress, [0, 0.58], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.58], [0, mobilePerformanceMode ? -18 : -24]);

  return (
    <section ref={sectionRef} className="relative min-h-[70vh] sm:min-h-[80vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background video — soft reveal like eyes adjusting to the space */}
      <motion.div
        className="absolute -inset-y-[5%] left-0 right-0 z-0 will-change-transform"
        style={{ y: bgY }}
        initial={{ scale: 1.02, opacity: 0.96 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.25, 0.4, 0.25, 1] }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="/images/manna-arched-alcove.webp"
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/manna-evenings-hero.mp4"
        />
        {/* Overlay gradient so content stays readable */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-brand-forest/50 via-brand-forest/35 to-brand-forest/70" />
      </motion.div>

      {/* Content — gentle unified reveal, like stepping into the space */}
      <motion.div
        className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 text-center pt-16 lg:pt-20"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        {/* Logo */}
        <motion.div
          className="flex justify-center mb-4 sm:mb-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 5, delay: 2, ease: 'easeOut' }}
          >
            <Image
              src="/images/Bread from Heaven.PNG"
              alt="Manna — Bread from Heaven"
              width={200}
              height={112}
              className="h-28 sm:h-32 md:h-36 lg:h-40 w-auto object-contain rounded-xl"
              priority
            />
          </motion.div>
        </motion.div>

        {/* Headline — emerges as one calm moment */}
        <motion.h1
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-white leading-[1.15] mb-5 sm:mb-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        >
          A place to gather,<br />
          a reason to stay
        </motion.h1>

        {/* Description */}
        <motion.p
          className="font-body text-[15px] sm:text-base md:text-lg text-white/90 leading-relaxed mb-8 sm:mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.4, ease: [0.25, 0.4, 0.25, 1] }}
        >
          {BRAND.description} Welcome to Manna.
        </motion.p>

        {/* Buttons */}
        <motion.div
          data-hero-actions
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 2.0, ease: [0.25, 0.4, 0.25, 1] }}
        >
          {/* Order Online hidden until Manna is ready; uncomment to restore
          {FEATURES.onlineOrdering && (
            <Button href={TOAST.orderOnline} external variant="accent" size="lg" className="w-full sm:w-auto">
              Order Online
            </Button>
          )}
          */}
          <Button href="/menu" variant="ghost" size="lg" className="w-full sm:w-auto">
            View Menu
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
