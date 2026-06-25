import { useState } from 'react';
import { speak, stopSpeaking } from '../../utils/speech';
import { useApp } from '../../context/AppContext';

interface SpeechButtonProps {
  text: string;
  size?: 'sm' | 'md';
}

export default function SpeechButton({ text, size = 'md' }: SpeechButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const { settings } = useApp();

  const handleClick = async () => {
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
      return;
    }
    try {
      setIsPlaying(true);
      await speak(text, { rate: settings.ttsRate });
    } catch (e) {
      // Speech not supported
    } finally {
      setIsPlaying(false);
    }
  };

  if (!settings.ttsEnabled) return null;

  const sizeClasses = size === 'sm' ? 'w-8 h-8 text-sm' : 'w-12 h-12 text-xl';

  return (
    <button
      onClick={handleClick}
      className={`${sizeClasses} rounded-full flex items-center justify-center
        transition-all duration-200 active:scale-90
        ${isPlaying
          ? 'bg-primary-500 text-white shadow-lg animate-pulse-soft'
          : 'bg-gray-100 text-gray-500 hover:bg-primary-100 hover:text-primary-600'
        }`}
      title={isPlaying ? '停止朗读' : '点击朗读'}
      aria-label={isPlaying ? '停止朗读' : '点击朗读'}
    >
      {isPlaying ? '⏹' : '🔊'}
    </button>
  );
}
