'use client';

import { useEffect } from 'react';
import { FiTrendingUp, FiClock, FiNavigation, FiTwitter, FiGithub, FiLinkedin } from 'react-icons/fi';
import { MdTrain } from 'react-icons/md';
import { motion } from 'framer-motion';

export default function Home() {
  const stats = [
    {
      id: 1,
      icon: <FiTrendingUp className="text-[#FB792B] w-8 h-8" />,
      title: 'Network Efficiency',
      value: '92%',
      description: 'Optimized routing & minimal delays',
    },
    {
      id: 2,
      icon: <FiClock className="text-[#FB792B] w-8 h-8" />,
      title: 'Average Punctuality',
      value: '87%',
      description: 'On-time arrival rate',
    },
    {
      id: 3,
      icon: <FiNavigation className="text-orange-600 w-8 h-8" />,
      title: 'Route Coverage',
      value: '100+',
      description: 'Trains monitored simultaneously',
    },
  ];

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-white via-white/100 to-white/90 text-white overflow-hidden mx-auto selection:bg-[#FB792B] selection:text-white">
      {/* <AnimatedBackground /> */}

      <div className="w-full relative mx-auto px-6 py-20 gap-16 bg-white">
                <div
          className="absolute inset-0 bg-cover bg-center opacity-20 z-0"
          style={{ backgroundImage: "url('https://i.pinimg.com/736x/df/ee/4e/dfee4efb05453172eaae20a8766a5446.jpg')" }}
          aria-hidden="true"
        ></div>
        <motion.section
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
          className="max-w-4xl mx-auto text-center lg:text-left space-y-8"
        >
          <h1 className="text-6xl font-extrabold leading-tight tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-[#223D77] drop-shadow-xl">
            Indian Railways <span className="text-orange-400">Optimizer</span>
          </h1>

          <p className="text-lg text-black leading-relaxed drop-shadow-lg">
            Empowering the future of railway traffic management with AI-powered optimization, real-time insights, and next-gen decision-making.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-6">
            <a
              href="/simulation"
              className="inline-flex items-center px-8 py-4 bg-white border border-[#FB792B] hover:border-orange-300 rounded-xl text-[#FB792B] font-semibold shadow-lg transition-all transform hover:scale-105 z-1"
            >
              View Simulation
              <FiTrendingUp className="ml-2 w-6 h-6" />
            </a>
            <a
              href="/train-analytics"
              className="inline-flex items-center px-8 py-4 bg-white border border-[#FB792B] hover:border-orange-300 text-[#FB792B] rounded-xl font-semibold transition-all transform hover:scale-105 z-1"
            >
              Train Analytics
              <FiNavigation className="ml-2 w-6 h-6" />
            </a>
          </div>

          <div className="w-full mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map(({ id, icon, title, value, description }) => (
              <motion.div
                key={id}
                whileHover={{ scale: 1.1 }}
                className="bg-blue-600/30 backdrop-blur-md rounded-xl px-16 py-8 flex flex-col items-center text-center shadow-xl transform transition-all duration-75"
              >
                <div className="mb-4">{icon}</div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-4xl font-extrabold my-2">{value}</p>
                <p className="text-white/80 text-sm">{description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 70, damping: 15, delay: 0.2 }}
          className="relative w-1/5 h-80 flex justify-center items-center select-none"
        >
          <MdTrain className="w-80 h-80 text-[#223D77] drop-shadow-lg animate-pulse" />
        </motion.div> */}
      </div>

      <section className="relative py-24 text-black">
        <div className="container max-w-7xl mx-auto px-6 text-center space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold tracking-tight"
          >
            Why Choose <span className="text-orange-400">IR Optimizer</span>?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <FiClock className="w-10 h-10 text-[#FB792B]" />, title: 'Real-Time Decisioning', desc: 'Leverages live data to dynamically optimize routes.' },
              { icon: <FiNavigation className="w-10 h-10 text-[#223D77]" />, title: 'Smart Scheduling', desc: 'Auto-adjusts based on delays, availability, and demand.' },
              { icon: <FiTrendingUp className="w-10 h-10 text-orange-600" />, title: 'Performance Boost', desc: 'Increases track utilization while maintaining safety.' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                className="flex flex-col items-center bg-gradient-to-tr from-blue-600/40 to-orange-400/30 backdrop-blur-md px-8 py-12 rounded-3xl transform transition-transform hover:scale-105 cursor-default"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                <p className="text-white/80 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
<footer className="text-black select-none border-t border-gray-300 px-4 py-6">
  <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
    {/* Left side - copyright & dev credit */}
    <div className="text-left text-sm">
      <p className="mb-1">&copy; 2025 Indian Railways. All rights reserved.</p>
      <p>
        Developed with passion by <strong>RailNatr</strong>.
      </p>
    </div>

    {/* Right side - social icons */}
    <div className="flex gap-6 text-blue-600">
      <a
        href="https://twitter.com/yourprofile"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Twitter"
        className="hover:text-blue-400 transition-colors"
      >
        <FiTwitter className="w-6 h-6" />
      </a>
      <a
        href="https://github.com/yourprofile"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="hover:text-gray-800 transition-colors"
      >
        <FiGithub className="w-6 h-6" />
      </a>
      <a
        href="https://linkedin.com/in/yourprofile"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="hover:text-blue-700 transition-colors"
      >
        <FiLinkedin className="w-6 h-6" />
      </a>
    </div>
  </div>
</footer>

    </main>
  );
}

// Animated Background Component
function AnimatedBackground() {
  return (
 <>
  <motion.div
    className="absolute top-[-150px] left-[-100px] w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-30"
    animate={{
      x: [0, 100, 50, 100, 0],
      y: [0, 50, 80, 50, 0],
      scale: [1, 1.2, 1.1, 1.3, 1],
      rotate: [0, 15, -15, 10, 0],
      opacity: [0.3, 0.5, 0.3, 0.6, 0.3],
      borderRadius: ["40% 60% 60% 40% / 60% 40% 60% 40%", "60% 40% 40% 60% / 40% 60% 40% 60%", "50% 50% 50% 50% / 50% 50% 50% 50%", "40% 60% 60% 40% / 60% 40% 60% 40%"]
    }}
    transition={{ repeat: Infinity, duration: 20, ease: 'easeInOut' }}
  />
  <motion.div
    className="absolute bottom-[-120px] right-[-80px] w-80 h-80 bg-orange-400 rounded-full filter blur-3xl opacity-20"
    animate={{
      x: [0, -80, -40, -80, 0],
      y: [0, -40, -60, -40, 0],
      scale: [1, 1.3, 1.1, 1.4, 1],
      rotate: [0, -10, 10, -10, 0],
      opacity: [0.2, 0.4, 0.25, 0.45, 0.2],
      borderRadius: ["50% 50% 60% 40% / 60% 50% 40% 50%", "60% 40% 50% 50% / 50% 60% 50% 40%", "55% 45% 55% 45% / 45% 55% 45% 55%", "50% 50% 60% 40% / 60% 50% 40% 50%"]
    }}
    transition={{ repeat: Infinity, duration: 25, ease: 'easeInOut' }}
  />
  <motion.div
    className="absolute top-[30%] left-[50%] w-64 h-64 bg-blue-600 rounded-full filter blur-2xl opacity-20"
    animate={{
      x: [-50, 50, 0, 50, -50],
      y: [0, 20, 40, 20, 0],
      scale: [1, 1.1, 1.05, 1.15, 1],
      rotate: [0, 20, -20, 15, 0],
      opacity: [0.2, 0.35, 0.25, 0.4, 0.2],
      borderRadius: ["45% 55% 55% 45% / 55% 45% 55% 45%", "50% 50% 50% 50% / 50% 50% 50% 50%", "40% 60% 60% 40% / 60% 40% 60% 40%", "55% 45% 45% 55% / 45% 55% 45% 55%"]
    }}
    transition={{ repeat: Infinity, duration: 22, ease: 'easeInOut' }}
  />
</>

  );
}

