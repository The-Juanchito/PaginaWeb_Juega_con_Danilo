import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Users, Clock, Gamepad2, Mic, ShieldCheck, Copy, Check, PlayCircle, Lightbulb, ListChecks } from 'lucide-react';

interface PlayWithDaniloProps {
  playerName: string;
  playerId: string;
  clan: string;
  clanRole: string;
  stats: {
    ranked: string;
    kd: string;
    clan: string;
  };
  schedule: {
    activeHours: string;
    preferredModes: string;
    communication: string;
    requirements: string;
  };
  instructions: string[];
  discordUrl: string;
}

export default function PlayWithDanilo({
  playerName, playerId, clan, clanRole, stats, schedule, instructions, discordUrl
}: PlayWithDaniloProps) {
  const [copied, setCopied] = useState(false);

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

  const tips = [
    { icon: <Clock className="w-6 h-6" />, title: 'Horarios activos', desc: schedule.activeHours },
    { icon: <Gamepad2 className="w-6 h-6" />, title: 'Modos preferidos', desc: schedule.preferredModes },
    { icon: <Mic className="w-6 h-6" />, title: 'Comunicación', desc: schedule.communication },
    { icon: <ShieldCheck className="w-6 h-6" />, title: 'Requisitos', desc: schedule.requirements },
  ];

  return (
    <section id="jugar" className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-5xl font-bold">
          Juega <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">con {playerName}</span>{' '}
          <Gamepad2 className="inline w-8 h-8 text-cyan-400" />
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Player Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
        >
          {/* Header */}
          <div className="flex gap-4 items-center mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-4xl text-white font-bold shadow-lg shadow-cyan-500/30">
              {playerName[0]}
            </div>
            <div>
              <h3 className="text-2xl font-bold">{playerName}</h3>
              <p className="text-yellow-400 text-sm">{clanRole}</p>
            </div>
          </div>

          {/* ID Box */}
          <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-2 border-yellow-400 rounded-2xl p-6 text-center mb-6">
            <p className="text-gray-400 text-sm mb-1">ID de Free Fire</p>
            <p className="font-mono text-3xl font-black text-yellow-400 tracking-wider my-2">
              {playerId}
            </p>
            <button
              onClick={handleCopyId}
              className="mt-3 px-5 py-2 bg-yellow-400 text-black rounded-lg font-bold hover:scale-105 hover:shadow-lg hover:shadow-yellow-400/50 transition-all flex items-center gap-2 mx-auto"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? '¡Copiado!' : 'Copiar ID'}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="text-center p-3 bg-white/5 border border-white/10 rounded-xl">
              <Trophy className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
              <h4 className="font-bold">{stats.ranked}</h4>
              <p className="text-xs text-gray-400">Ranked</p>
            </div>
            <div className="text-center p-3 bg-white/5 border border-white/10 rounded-xl">
              <Flame className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
              <h4 className="font-bold">{stats.kd}</h4>
              <p className="text-xs text-gray-400">Promedio</p>
            </div>
            <div className="text-center p-3 bg-white/5 border border-white/10 rounded-xl">
              <Users className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
              <h4 className="font-bold">Clan</h4>
              <p className="text-xs text-gray-400">{stats.clan}</p>
            </div>
          </div>

          {/* Play Button */}
          <button
            onClick={handleOpenFF}
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-bold text-lg shadow-lg shadow-blue-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-400/60 transition-all flex items-center justify-center gap-2"
          >
            <PlayCircle className="w-6 h-6" /> JUGAR CON {playerName.toUpperCase()}
          </button>

          {/* Steps */}
          <div className="mt-6">
            <h4 className="text-cyan-400 font-bold flex items-center gap-2 mb-4">
              <ListChecks className="w-5 h-5" /> Pasos para agregarme:
            </h4>
            <div className="grid grid-cols-4 gap-2">
              {instructions.map((step, i) => (
                <div key={i} className="text-center">
                  <div className="w-10 h-10 mx-auto mb-2 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center font-black text-lg text-white">
                    {i + 1}
                  </div>
                  <p className="text-xs text-gray-400">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tips Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
        >
          <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2 mb-6">
            <Lightbulb className="w-6 h-6" /> Consejos para jugar conmigo
          </h3>

          <div className="grid gap-4">
            {tips.map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex gap-4 items-start p-4 bg-white/[0.03] border border-white/10 rounded-xl hover:border-cyan-400/50 transition-all"
              >
                <div className="text-yellow-400 flex-shrink-0">{tip.icon}</div>
                <div>
                  <h4 className="font-bold text-sm">{tip.title}</h4>
                  <p className="text-gray-400 text-sm">{tip.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Discord CTA */}
          <div className="mt-8 text-center p-6 bg-[#5865F2]/10 border border-[#5865F2]/30 rounded-2xl">
            <p className="text-lg font-bold mb-2">💬 Únete a nuestro Discord</p>
            <p className="text-gray-400 text-sm mb-4">Coordina partidas, encuentra squad y participa en eventos</p>
            <a
              href={discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-3 px-6 bg-[#5865F2] text-white rounded-xl font-bold hover:-translate-y-1 hover:shadow-lg hover:shadow-[#5865F2]/40 transition-all"
            >
              Unirse al Discord
            </a>
          </div>

          {/* Bot Commands */}
          <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl">
            <h4 className="font-bold text-sm mb-3 text-purple-300">🤖 Comandos del Bot en Discord:</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-white/5 rounded-lg p-2">
                <code className="text-cyan-400">!id</code>
                <p className="text-gray-400 mt-1">Ver ID de Danilo</p>
              </div>
              <div className="bg-white/5 rounded-lg p-2">
                <code className="text-cyan-400">!misiones</code>
                <p className="text-gray-400 mt-1">Misiones activas</p>
              </div>
              <div className="bg-white/5 rounded-lg p-2">
                <code className="text-cyan-400">!clan</code>
                <p className="text-gray-400 mt-1">Ranking del clan</p>
              </div>
              <div className="bg-white/5 rounded-lg p-2">
                <code className="text-cyan-400">!ayuda</code>
                <p className="text-gray-400 mt-1">Ver comandos</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
