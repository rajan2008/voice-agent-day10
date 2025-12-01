'use client';

import { motion } from 'motion/react';
import { Button } from '@/components/livekit/button';
import { Microphone, Phone, Sparkle, MaskHappy } from '@phosphor-icons/react';

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: () => void;
}

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  return (
    <div ref={ref} className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 h-full w-full overflow-auto">
      {/* Hero Section - DARK */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 relative">
        {/* Animated Background Elements - DARK */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 right-20 w-64 h-64 bg-purple-900/30 rounded-full blur-3xl opacity-50"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-pink-900/30 rounded-full blur-3xl opacity-50"
        />

        {/* Animated Microphone Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative mb-8 z-10"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 blur-2xl opacity-40"
          />
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="relative w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-2xl shadow-purple-500/50"
          >
            <Microphone className="w-16 h-16 text-white" weight="fill" />
          </motion.div>
        </motion.div>

        {/* Title with Letter Animation - DARK */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4 text-6xl font-bold text-white z-10"
        >
          <motion.span
            animate={{ color: ['#a855f7', '#ec4899', '#a855f7'] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Improv Battle
          </motion.span>
        </motion.h1>

        {/* Subtitle - DARK */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-slate-300 max-w-2xl mb-4 text-2xl font-light z-10"
        >
          Voice-First Improv Game Show
        </motion.p>

        {/* Description - DARK */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-slate-400 max-w-xl mb-12 text-lg z-10"
        >
          Step into the spotlight! Our AI host will give you improv scenarios to act out. Get ready for varied reactions - sometimes supportive, sometimes critical, but always entertaining!
        </motion.p>

        {/* Connect Button with Pulse Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="relative z-10"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 rounded-full bg-purple-500 blur-xl"
          />
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="primary"
              size="lg"
              onClick={onStartCall}
              className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-16 py-8 text-xl rounded-full shadow-2xl shadow-purple-500/50 transition-all duration-300"
            >
              <motion.span
                className="relative z-10 flex items-center gap-3"
                animate={{
                  x: [0, 2, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Phone size={28} weight="bold" />
                </motion.div>
                {startButtonText}
              </motion.span>
              <motion.div
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            </Button>
          </motion.div>
        </motion.div>

        {/* Features Grid with Stagger Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl z-10"
        >
          {/* Feature 1 */}
          <motion.div
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="bg-slate-800 border-2 border-purple-700 rounded-2xl p-8 hover:border-purple-500 hover:shadow-xl hover:shadow-purple-500/30 transition-all"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 mx-auto shadow-lg"
            >
              <Microphone className="w-8 h-8 text-white" weight="bold" />
            </motion.div>
            <h3 className="text-white font-bold text-xl mb-2">Voice Improv</h3>
            <p className="text-slate-300">
              Act out scenarios using your voice. No scripts, just pure improvisation!
            </p>
          </motion.div>

          {/* Feature 2 - DARK */}
          <motion.div
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="bg-slate-800 border-2 border-pink-700 rounded-2xl p-8 hover:border-pink-500 hover:shadow-xl hover:shadow-pink-500/30 transition-all"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center mb-4 mx-auto shadow-lg"
            >
              <Sparkle className="w-8 h-8 text-white" weight="bold" />
            </motion.div>
            <h3 className="text-white font-bold text-xl mb-2">Realistic Reactions</h3>
            <p className="text-slate-300">
              Get varied feedback from the AI host - supportive, critical, or mixed!
            </p>
          </motion.div>

          {/* Feature 3 - DARK */}
          <motion.div
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="bg-slate-800 border-2 border-purple-700 rounded-2xl p-8 hover:border-purple-500 hover:shadow-xl hover:shadow-purple-500/30 transition-all"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 mx-auto shadow-lg"
            >
              <MaskHappy className="w-8 h-8 text-white" weight="bold" />
            </motion.div>
            <h3 className="text-white font-bold text-xl mb-2">Personalized Summary</h3>
            <p className="text-slate-300">
              Receive a closing summary of your unique improv style and performance!
            </p>
          </motion.div>
        </motion.div>

        {/* Stats with Counter Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-16 flex flex-wrap justify-center gap-12 text-center z-10"
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="bg-slate-800 rounded-2xl px-8 py-6 border-2 border-purple-700"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl font-bold text-purple-400 mb-2"
            >
              3-5
            </motion.div>
            <div className="text-slate-300 text-sm font-medium">Improv Rounds</div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="bg-slate-800 rounded-2xl px-8 py-6 border-2 border-pink-700"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              className="text-4xl font-bold text-pink-400 mb-2"
            >
              AI
            </motion.div>
            <div className="text-slate-300 text-sm font-medium">Improv Host</div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="bg-slate-800 rounded-2xl px-8 py-6 border-2 border-purple-700"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              className="text-4xl font-bold text-purple-400 mb-2"
            >
              Real
            </motion.div>
            <div className="text-slate-300 text-sm font-medium">Reactions</div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};
