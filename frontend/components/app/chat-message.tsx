'use client';

import { motion } from 'motion/react';
import { User, Headset } from '@phosphor-icons/react';

interface ChatMessageProps {
  message: string;
  isAgent: boolean;
  timestamp?: Date;
}

export function ChatMessage({ message, isAgent, timestamp }: ChatMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-4 mb-6 ${isAgent ? 'justify-start' : 'justify-end'}`}
    >
      {isAgent && (
        <div className="flex-shrink-0">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Headset className="w-7 h-7 text-white" weight="bold" />
          </div>
        </div>
      )}
      
      <div className={`max-w-[80%] ${isAgent ? '' : 'order-1'}`}>
        <div
          className={`rounded-2xl px-6 py-4 shadow-lg ${
            isAgent
              ? 'bg-slate-800 border-2 border-slate-700'
              : 'bg-gradient-to-r from-purple-600 to-pink-600 border-2 border-purple-500'
          }`}
        >
          <p className={`text-base leading-relaxed font-medium ${isAgent ? 'text-slate-100' : 'text-white'}`}>{message}</p>
        </div>
        {timestamp && (
          <p className={`text-xs text-slate-500 mt-2 px-2 ${isAgent ? 'text-left' : 'text-right'}`}>
            {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        )}
      </div>

      {!isAgent && (
        <div className="flex-shrink-0 order-2">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center shadow-lg shadow-slate-500/30">
            <User className="w-7 h-7 text-white" weight="bold" />
          </div>
        </div>
      )}
    </motion.div>
  );
}
