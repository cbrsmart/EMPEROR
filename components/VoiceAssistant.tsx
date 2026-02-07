
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { SYSTEM_INSTRUCTION } from '../constants';
import { createBlob, decode, decodeAudioData } from '../utils/audio';

interface VoiceAssistantProps {
  isActive: boolean;
  knowledgeBase?: string;
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ isActive, knowledgeBase }) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [transcription, setTranscription] = useState('');
  
  const audioContextInput = useRef<AudioContext | null>(null);
  const audioContextOutput = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const cleanup = useCallback(() => {
    if (sessionRef.current) {
      // Correctly close the session as per the official guidelines.
      sessionRef.current.close();
      sessionRef.current = null;
    }
    setIsConnected(false);
    setIsConnecting(false);
    setTranscription('');
    if (audioContextInput.current) audioContextInput.current.close();
    if (audioContextOutput.current) audioContextOutput.current.close();
  }, []);

  const startSession = async () => {
    if (isConnected || isConnecting) return;
    
    setIsConnecting(true);
    // Initialize GoogleGenAI with the API key from process.env.API_KEY directly.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    try {
      audioContextInput.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      audioContextOutput.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const finalInstruction = `${SYSTEM_INSTRUCTION}\n\nADDITIONAL EMPEROR KNOWLEDGE:\n${knowledgeBase || "No additional knowledge provided."}`;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
          },
          systemInstruction: finalInstruction,
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            setIsConnected(true);
            setIsConnecting(false);
            
            const source = audioContextInput.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioContextInput.current!.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              // Use the session promise to send data to avoid stale closures.
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextInput.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.outputTranscription) {
              setTranscription(prev => prev + " " + message.serverContent!.outputTranscription!.text);
            }
            
            const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData && audioContextOutput.current) {
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, audioContextOutput.current.currentTime);
              const buffer = await decodeAudioData(decode(audioData), audioContextOutput.current, 24000, 1);
              const source = audioContextOutput.current.createBufferSource();
              source.buffer = buffer;
              source.connect(audioContextOutput.current.destination);
              source.onended = () => sourcesRef.current.delete(source);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => {
            console.error('Live API Error:', e);
            cleanup();
          },
          onclose: () => {
            cleanup();
          }
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error('Failed to connect to Live API:', err);
      setIsConnecting(false);
    }
  };

  return (
    <div className={`fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4 transition-all duration-500 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
      {isConnected && (transcription || isConnecting) && (
        <div className="max-w-xs bg-black/90 backdrop-blur-3xl border border-amber-500/30 rounded-[2rem] p-6 shadow-3xl animate-in fade-in slide-in-from-bottom-6 duration-500">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
            <span className="text-[9px] uppercase tracking-[0.4em] text-white/50 font-black">Emperor Neural Link</span>
          </div>
          <p className="text-sm text-white/90 leading-relaxed italic font-light line-clamp-4">
            {transcription || "Establishing imperial connection..."}
          </p>
        </div>
      )}

      <button
        onClick={isConnected ? cleanup : startSession}
        disabled={isConnecting}
        className={`
          group relative flex items-center justify-center w-20 h-20 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 overflow-hidden
          ${isConnected ? 'bg-red-500 scale-110' : 'bg-amber-500 hover:scale-110 active:scale-95'}
          disabled:opacity-50
        `}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {isConnecting ? (
          <i className="fa-solid fa-sync fa-spin text-3xl text-white" />
        ) : isConnected ? (
          <i className="fa-solid fa-microphone-slash text-3xl text-white" />
        ) : (
          <i className="fa-solid fa-microphone-lines text-3xl text-white" />
        )}
        
        {!isConnected && !isConnecting && (
          <span className="absolute -top-14 right-0 whitespace-nowrap bg-black/80 backdrop-blur-xl text-[10px] text-amber-400 px-4 py-2 rounded-full border border-amber-500/30 uppercase tracking-[0.2em] font-black group-hover:opacity-100 opacity-0 transition-all translate-y-2 group-hover:translate-y-0">
            EMPEROR NEURAL LINK
          </span>
        )}
      </button>
    </div>
  );
};
