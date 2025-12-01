'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { AppConfig } from '@/app-config';
import {
  AgentControlBar,
  type ControlBarControls,
} from '@/components/livekit/agent-control-bar/agent-control-bar';
import { useChatMessages } from '@/hooks/useChatMessages';
import { useConnectionTimeout } from '@/hooks/useConnectionTimout';
import { useDebugMode } from '@/hooks/useDebug';
import { ScrollArea } from '../livekit/scroll-area/scroll-area';
import { VoiceVisualizer } from './voice-visualizer';
import { ChatMessage } from './chat-message';
import { cn } from '@/lib/utils';
import { useChat } from '@livekit/components-react';
import { Microphone, MaskHappy } from '@phosphor-icons/react';

const MotionBottom = motion.create('div');

const IN_DEVELOPMENT = process.env.NODE_ENV !== 'production';
const BOTTOM_VIEW_MOTION_PROPS = {
  variants: {
    visible: {
      opacity: 1,
      translateY: '0%',
    },
    hidden: {
      opacity: 0,
      translateY: '100%',
    },
  },
  initial: 'hidden',
  animate: 'visible',
  exit: 'hidden',
  transition: {
    duration: 0.3,
    delay: 0.5,
    ease: 'easeOut',
  },
};

interface FadeProps {
  top?: boolean;
  bottom?: boolean;
  className?: string;
}

export function Fade({ top = false, bottom = false, className }: FadeProps) {
  return (
    <div
      className={cn(
        'from-background pointer-events-none h-4 bg-linear-to-b to-transparent',
        top && 'bg-linear-to-b',
        bottom && 'bg-linear-to-t',
        className
      )}
    />
  );
}
interface SessionViewProps {
  appConfig: AppConfig;
}

export const SessionView = ({
  appConfig,
  ...props
}: React.ComponentProps<'section'> & SessionViewProps) => {
  useConnectionTimeout(200_000);
  useDebugMode({ enabled: IN_DEVELOPMENT });

  const messages = useChatMessages();
  const [agentSpeaking, setAgentSpeaking] = useState(false);
  const [userSpeaking, setUserSpeaking] = useState(false);
  const [textInput, setTextInput] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { send: sendChat } = useChat();

  const controls: ControlBarControls = {
    leave: true,
    microphone: true,
    chat: false,
    camera: false,
    screenShare: false,
  };

  const handleSendText = () => {
    if (textInput.trim()) {
      sendChat(textInput);
      setTextInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendText();
    }
  };

  useEffect(() => {
    const lastMessage = messages.at(-1);
    const lastMessageIsLocal = lastMessage?.from?.isLocal === true;

    if (scrollAreaRef.current && lastMessageIsLocal) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }

    // Detect speaking
    if (lastMessage) {
      if (lastMessageIsLocal) {
        setUserSpeaking(true);
        setTimeout(() => setUserSpeaking(false), 2000);
      } else {
        setAgentSpeaking(true);
        setTimeout(() => setAgentSpeaking(false), 2000);
      }
    }
  }, [messages]);



  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative z-10 h-full w-full overflow-hidden flex flex-col" {...props}>
      {/* Top Header/Navbar - DARK */}
      <div className="w-full border-b border-slate-700 bg-slate-900/95 backdrop-blur-sm shadow-lg">
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <MaskHappy size={24} weight="fill" className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Improv Battle
              </h1>
              <p className="text-sm text-slate-400">Voice-First Improv Game Show</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-slate-500">Connected</p>
              <p className="text-sm text-green-400 font-semibold">● Live</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
      {/* Voice Visualizers with Mic in Center - COMPACT DARK */}
      <div className="relative px-6 py-4 border-b border-slate-700 bg-slate-800/50">
        <div className="flex items-center justify-center gap-3">
          {/* Agent Wave - Left */}
          <div className="flex-1">
            <p className="text-xs text-slate-400 font-medium mb-2 text-center">Host</p>
            <VoiceVisualizer isActive={agentSpeaking} side="left" />
          </div>

          {/* Center Mic Button with Animated Rings - SMALLER */}
          <div className="flex flex-col items-center gap-2 px-4">
            <div className="relative w-32 h-32 flex items-center justify-center">
              {/* Constant outer glow - always visible, no animation */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(147, 51, 234, 0.4), rgba(236, 72, 153, 0.3) 50%, transparent 70%)',
                  filter: 'blur(30px)',
                }}
              />
              
              {/* Animated gradient rings - only when speaking - SMALLER */}
              {(agentSpeaking || userSpeaking) && (
                <>
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: agentSpeaking
                        ? 'conic-gradient(from 0deg, rgba(236, 72, 153, 0.4), rgba(147, 51, 234, 0.4), rgba(168, 85, 247, 0.4), rgba(236, 72, 153, 0.4))'
                        : 'conic-gradient(from 0deg, rgba(168, 85, 247, 0.4), rgba(147, 51, 234, 0.4), rgba(236, 72, 153, 0.4), rgba(168, 85, 247, 0.4))',
                      filter: 'blur(15px)',
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  />
                </>
              )}
              
              {/* Mic button - SMALLER */}
              <button
                className="relative w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700 border-2 border-purple-400 shadow-xl shadow-purple-500/50 overflow-hidden"
              >
                {/* Inner glow - constant */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/30 via-transparent to-pink-400/30" />
                
                {/* Mic icon - SMALLER */}
                <Microphone className="relative w-10 h-10 text-white drop-shadow-lg" weight="fill" />
              </button>
            </div>
            <p className="text-xs text-slate-300 font-medium">
              {agentSpeaking ? '🎭 Host' : userSpeaking ? '🎤 You' : '⚡ Ready'}
            </p>
          </div>

          {/* User Wave - Right */}
          <div className="flex-1">
            <p className="text-xs text-slate-400 font-medium mb-2 text-center">You</p>
            <VoiceVisualizer isActive={userSpeaking} side="right" />
          </div>
        </div>
      </div>

        {/* Chat Messages - BIGGER DARK */}
        <ScrollArea ref={scrollAreaRef} className="flex-1 px-8 py-8 bg-slate-900">
          <div className="mx-auto max-w-4xl space-y-6">
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg.message}
                isAgent={!msg.from?.isLocal}
                timestamp={new Date(msg.timestamp)}
              />
            ))}
          </div>
        </ScrollArea>

        {/* Bottom Control Bar with Text Input - DARK */}
        <MotionBottom
          {...BOTTOM_VIEW_MOTION_PROPS}
          className="border-t border-slate-700 bg-slate-900/95 backdrop-blur-sm shadow-lg"
        >
          <div className="relative mx-auto max-w-4xl px-6 py-4">
            {/* Text Input Box - DARK */}
            <div className="mb-3 flex gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message or use voice..."
                className="flex-1 px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button
                onClick={handleSendText}
                disabled={!textInput.trim()}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-purple-500/30"
              >
                Send
              </button>
            </div>
            
            {/* Voice Controls */}
            <div className="flex justify-center">
              <AgentControlBar controls={controls} />
            </div>
          </div>
        </MotionBottom>
      </div>
    </section>
  );
};
