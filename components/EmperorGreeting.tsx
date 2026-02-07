
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { INITIAL_GREETING } from '../constants';
import { decode, decodeAudioData } from '../utils/audio';

interface EmperorGreetingProps {
  onStart?: () => void;
  customGreeting?: string;
}

export const EmperorGreeting: React.FC<EmperorGreetingProps> = ({ onStart, customGreeting }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const audioContext = useRef<AudioContext | null>(null);
  const gainNode = useRef<GainNode | null>(null);
  const sourceNode = useRef<AudioBufferSourceNode | null>(null);
  const audioBuffer = useRef<AudioBuffer | null>(null);

  const initAudio = () => {
    if (!audioContext.current) {
      audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      gainNode.current = audioContext.current.createGain();
      gainNode.current.connect(audioContext.current.destination);
    }
  };

  const stopGreeting = () => {
    if (sourceNode.current) {
      try {
        sourceNode.current.stop();
      } catch (e) {}
      sourceNode.current = null;
    }
    setIsPlaying(false);
  };

  const playGreeting = async () => {
    if (isPlaying) {
      stopGreeting();
      return;
    }

    setIsLoading(true);
    try {
      initAudio();
      // Initialize GoogleGenAI with the API key from process.env.API_KEY directly.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const textToSpeak = customGreeting || INITIAL_GREETING;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Speak with visionary authority as Emperor Khalid Rind. Message: ${textToSpeak}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Charon' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio && audioContext.current) {
        const buffer = await decodeAudioData(
          decode(base64Audio),
          audioContext.current,
          24000,
          1
        );
        audioBuffer.current = buffer;
        startBuffer(buffer);
      }
    } catch (err) {
      console.error('Failed to generate Emperor voice:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const startBuffer = (buffer: AudioBuffer) => {
    if (!audioContext.current || !gainNode.current) return;
    
    stopGreeting();
    
    const source = audioContext.current.createBufferSource();
    source.buffer = buffer;
    source.connect(gainNode.current);
    source.onended = () => setIsPlaying(false);
    source.start();
    sourceNode.current = source;
    setIsPlaying(true);
    if (onStart) onStart();
  };

  useEffect(() => {
    if (gainNode.current) {
      gainNode.current.gain.setTargetAtTime(volume, audioContext.current?.currentTime || 0, 0.05);
    }
  }, [volume]);

  return (
    <div className="bg-black/90 backdrop-blur-3xl border border-amber-500/20 rounded-[2rem] p-6 flex items-center gap-6 shadow-3xl hover:border-amber-500/40 transition-all duration-700">
      <button
        onClick={playGreeting}
        disabled={isLoading}
        aria-label={isPlaying ? "Silence Emperor" : "Summon Imperial Decree"}
        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 relative group
          ${isPlaying ? 'bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.6)] animate-pulse' : 'bg-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.6)] hover:rotate-12'}
          disabled:opacity-50
        `}
      >
        {isLoading ? (
          <i className="fa-solid fa-atom fa-spin text-black text-2xl" />
        ) : isPlaying ? (
          <i className="fa-solid fa-stop text-black text-2xl" />
        ) : (
          <i className="fa-solid fa-play text-black text-2xl ml-1" />
        )}
      </button>

      <div className="flex flex-col flex-1 gap-3">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[10px] font-orbitron font-black uppercase tracking-[0.4em] text-amber-500 italic">
              Imperial Decree
            </span>
            <span className="text-[8px] uppercase tracking-[0.2em] text-white/30 font-bold mt-1">Neural Frequency: 24kHz</span>
          </div>
          {isPlaying && (
            <div className="flex gap-1 h-6 items-center">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="w-1 bg-amber-500/80 rounded-full animate-bounce" 
                     style={{ height: `${Math.random() * 100}%`, animationDuration: `${0.4 + i * 0.1}s` }} />
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-4">
          <i className="fa-solid fa-volume-low text-xs text-white/20" />
          <div className="relative flex-1 group/vol">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-amber-500 hover:bg-white/10 transition-all"
            />
          </div>
          <i className="fa-solid fa-volume-high text-xs text-white/40" />
        </div>
      </div>
    </div>
  );
};
