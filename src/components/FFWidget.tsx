import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, X, Copy, Check, ExternalLink, Info, Circle } from 'lucide-react';

interface FFWidgetProps {
  playerName: string;
  playerId: string;
  clan: string;
  status: string;
  discordUrl: string;
  instructions: string[];
}

export default function FFWidget({ playerName, playerId, clan, status, discordUrl, instructions }: FFWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAuto, setShowAuto] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem('ffWidgetShown')) {
        setShowAuto(true);
        sessionStorage.setItem('ffWidgetShown', 'true');
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleCopyId = () => {
    navigator.clipboard.writeText(playerId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleOpenFF = () => {
    const deepLink = `garenaff://profile/${playerId}`;
    window.location.href = deepLink;
    setTimeout(() => {
      if (!document.hidden) {
        handleCopyId();
        alert(`🎮 Para jugar con ${playerName}:\n\n1. Abre Free Fire\n2. Ve a Amigos → Agregar\n3. Pega el ID: ${playerId}\n\n💡 El ID ya está copiado en tu portapapeles`);
      }
    }, 2000);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const widget = document.getElementById('ffWidget');
      if (widget && !widget.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50" id="ffWidget">
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={showAuto ? {
          boxShadow: [
            '0 0 30px rgba(0,168,255,0.5)',
            '0 0 50px rgba(0,229,255,0.8)',
            '0 0 30px rgba(0,168,255,0.5)',
          ]
        } : {}}
        transition={showAuto ? { duration: 2, repeat: Infinity } : {}}
        onClick={() => { setIsOpen(!isOpen); setShowAuto(false); }}
        className="w-[70px] h-[70px] rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-0 text-white text-3xl cursor-pointer relative flex items-center justify-center shadow-lg"
      >
        <Gamepad2 className="w-8 h-8" />
        <span className="absolute -top-2 -right-2 bg-pink-500 text-white px-2 py-0.5 rounded-xl text-[0.65rem] font-bold animate-bounce">
          ¡JUGUEMOS!
        </span>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="absolute bottom-[90px] right-0 w-[350px] max-w-[90vw] bg-slate-800 border border-white/10 rounded-2xl overflow-hidden shadow-2xl origin-bottom-right"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 flex justify-between items-center">
              <h3 className="text-lg font-bold flex items-center gap-2">
                🔥 Jugar con {playerName}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="bg-white/20 hover:bg-white/30 w-8 h-8 rounded-full flex items-center justify-center transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5">
              {/* ID Card */}
              <div className="flex gap-4 items-center bg-white/5 border border-white/10 rounded-xl p-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-2xl text-white font-bold">
                  {playerName[0]}
                </div>
                <div>
                  <h4 className="font-bold text-lg">{playerName}</h4>
                  <p className="font-mono font-bold text-yellow-400 text-sm">
                    ID: {playerId}
                  </p>
                  <p className="text-xs text-cyan-400 flex items-center gap-1">
                    <Circle className="w-2 h-2 fill-cyan-400" /> {status}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-4">
                <button
                  onClick={handleCopyId}
                  className="flex-1 py-3 rounded-xl font-bold flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 transition-all text-sm"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? '¡Copiado!' : 'Copiar ID'}
                </button>
                <button
                  onClick={handleOpenFF}
                  className="flex-1 py-3 rounded-xl font-bold flex items-center justify-center gap-2 bg-white/5 border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-all text-sm"
                >
                  <ExternalLink className="w-4 h-4" /> Abrir FF
                </button>
              </div>

              {/* Instructions */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-4">
                <h5 className="text-sm text-cyan-400 font-bold mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4" /> Cómo agregarme:
                </h5>
                <ol className="text-sm text-gray-400 list-decimal list-inside space-y-1">
                  {instructions.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>

              {/* Discord */}
              <div className="text-center">
                <p className="text-gray-400 text-sm mb-2">¿Prefieres coordinar por Discord?</p>
                <a
                  href={discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2 px-4 bg-[#5865F2] text-white rounded-lg font-semibold text-sm hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#5865F2]/40 transition-all"
                >
                  💬 Unirse al Discord
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
