import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Users, Clock, Star, Filter, Calendar, Trophy, Sparkles, ChevronDown, Search } from 'lucide-react';
import FFWidget from './components/FFWidget';
import PlayWithDanilo from './components/PlayWithDanilo';

interface Game {
  id: number;
  title: string;
  category: string;
  difficulty: string;
  players: string;
  duration: string;
  description: string;
  image: string;
  rating: number;
  tags: string[];
  featured: boolean;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

interface ScheduleItem {
  day: string;
  activity: string;
  time: string;
}

interface SiteData {
  site: {
    name: string;
    tagline: string;
    description: string;
    author: string;
    version: string;
    social: { github: string; contact: string; discord: string };
  };
  freefire: {
    playerName: string;
    playerId: string;
    clan: string;
    clanRole: string;
    status: string;
    stats: { ranked: string; kd: string; clan: string };
    schedule: { activeHours: string; preferredModes: string; communication: string; requirements: string };
    instructions: string[];
  };
  categories: Category[];
  games: Game[];
  schedule: { weekly: ScheduleItem[] };
  stats: { totalGames: number; totalCategories: number; totalPlayers: string; avgRating: number };
}

export default function App() {
  const [data, setData] = useState<SiteData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showSchedule, setShowSchedule] = useState<boolean>(false);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  useEffect(() => {
    fetch('/data/games.json')
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error('Error loading games:', err));
  }, []);

  const filteredGames = data?.games.filter(game => {
    const matchesCategory = selectedCategory === 'all' || game.category === selectedCategory;
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  }) || [];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Fácil': return 'bg-green-100/20 text-green-300 border-green-400/20';
      case 'Intermedio': return 'bg-yellow-100/20 text-yellow-300 border-yellow-400/20';
      case 'Avanzado': return 'bg-red-100/20 text-red-300 border-red-400/20';
      default: return 'bg-gray-100/20 text-gray-300 border-gray-400/20';
    }
  };

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="text-6xl"
        >
          🎮
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎮</span>
            <span className="text-lg font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
              {data.site.name}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#inicio" className="text-gray-300 hover:text-white transition-colors text-sm">Inicio</a>
            <a href="#juegos" className="text-gray-300 hover:text-white transition-colors text-sm">Juegos</a>
            <a href="#jugar" className="text-gray-300 hover:text-cyan-400 transition-colors text-sm flex items-center gap-1">
              <Gamepad2 className="w-4 h-4" /> Jugar
            </a>
            <a href="#horario" className="text-gray-300 hover:text-white transition-colors text-sm">Horario</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="inicio" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-pink-600/20"></div>
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              {['🎲', '🎮', '⚽', '🎨', '🧠', '🎵', '🏆', '⭐'][Math.floor(Math.random() * 8)]}
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-4 py-16 md:py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="w-8 h-8 text-yellow-400" />
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-200 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                {data.site.name}
              </h1>
              <Sparkles className="w-8 h-8 text-yellow-400" />
            </div>
            <p className="text-2xl md:text-3xl text-purple-200 font-light mb-6">
              {data.site.tagline}
            </p>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
              {data.site.description}
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <Gamepad2 className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">{data.stats.totalGames}</div>
              <div className="text-sm text-gray-400">Juegos</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <Filter className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">{data.stats.totalCategories}</div>
              <div className="text-sm text-gray-400">Categorías</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <Users className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">{data.stats.totalPlayers}</div>
              <div className="text-sm text-gray-400">Jugadores</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <Star className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">{data.stats.avgRating}</div>
              <div className="text-sm text-gray-400">Rating Promedio</div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* ===== PLAY WITH DANILO SECTION ===== */}
      <PlayWithDanilo
        playerName={data.freefire.playerName}
        playerId={data.freefire.playerId}
        clan={data.freefire.clan}
        clanRole={data.freefire.clanRole}
        stats={data.freefire.stats}
        schedule={data.freefire.schedule}
        instructions={data.freefire.instructions}
        discordUrl={data.site.social.discord}
      />

      {/* Categories & Games Section */}
      <section id="juegos" className="container mx-auto px-4 py-12">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-3xl md:text-4xl font-bold text-center mb-8"
        >
          🎯 Categorías de Juegos
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory('all')}
            className={`p-4 rounded-xl border transition-all ${
              selectedCategory === 'all'
                ? 'bg-white/20 border-white/40 shadow-lg shadow-purple-500/20'
                : 'bg-white/5 border-white/10 hover:bg-white/10'
            }`}
          >
            <div className="text-3xl mb-2">🌟</div>
            <div className="text-sm font-medium">Todos</div>
          </motion.button>
          {data.categories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(cat.id)}
              className={`p-4 rounded-xl border transition-all ${
                selectedCategory === cat.id
                  ? 'bg-white/20 border-white/40 shadow-lg shadow-purple-500/20'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <div className="text-sm font-medium">{cat.name}</div>
            </motion.button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar juegos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all"
            />
          </div>
        </div>

        {/* Games Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredGames.map((game) => (
              <motion.div
                key={game.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 cursor-pointer hover:bg-white/10 transition-all group"
                onClick={() => setSelectedGame(game)}
              >
                {game.featured && (
                  <div className="flex items-center gap-1 mb-3">
                    <Trophy className="w-4 h-4 text-yellow-400" />
                    <span className="text-xs text-yellow-400 font-medium">Destacado</span>
                  </div>
                )}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {game.image}
                </div>
                <h3 className="text-xl font-bold mb-2">{game.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{game.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`text-xs px-2 py-1 rounded-full border ${getDifficultyColor(game.difficulty)}`}>
                    {game.difficulty}
                  </span>
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-100/20 text-blue-300 border border-blue-300/20">
                    👥 {game.players}
                  </span>
                  <span className="text-xs px-2 py-1 rounded-full bg-purple-100/20 text-purple-300 border border-purple-300/20">
                    ⏱️ {game.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-medium">{game.rating}</span>
                  </div>
                  <div className="flex gap-1">
                    {game.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-gray-300">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredGames.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-gray-400">No se encontraron juegos con esos filtros</p>
          </div>
        )}
      </section>

      {/* Schedule Section */}
      <section id="horario" className="container mx-auto px-4 py-12">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowSchedule(!showSchedule)}
          className="w-full max-w-3xl mx-auto flex items-center justify-between bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-400/30 rounded-2xl p-6 mb-6"
        >
          <div className="flex items-center gap-3">
            <Calendar className="w-8 h-8 text-purple-300" />
            <div className="text-left">
              <h2 className="text-2xl font-bold">📅 Horario Semanal</h2>
              <p className="text-gray-400 text-sm">Organiza tus sesiones de juego</p>
            </div>
          </div>
          <motion.div animate={{ rotate: showSchedule ? 180 : 0 }}>
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {showSchedule && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="max-w-3xl mx-auto overflow-hidden"
            >
              <div className="grid gap-3">
                {data.schedule.weekly.map((item, index) => (
                  <motion.div
                    key={item.day}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
                  >
                    <div className="w-20 text-center">
                      <div className="text-sm font-bold text-purple-300">{item.day}</div>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{item.activity}</div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{item.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Game Detail Modal */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedGame(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/20 rounded-3xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="text-center mb-6">
                <div className="text-7xl mb-4">{selectedGame.image}</div>
                <h3 className="text-3xl font-bold mb-2">{selectedGame.title}</h3>
                <div className="flex items-center justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(selectedGame.rating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-lg font-medium">{selectedGame.rating}</span>
                </div>
              </div>

              <p className="text-gray-300 text-center mb-6">{selectedGame.description}</p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center bg-white/5 rounded-xl p-3">
                  <Users className="w-6 h-6 mx-auto mb-1 text-blue-400" />
                  <div className="text-sm font-medium">{selectedGame.players}</div>
                  <div className="text-xs text-gray-400">Jugadores</div>
                </div>
                <div className="text-center bg-white/5 rounded-xl p-3">
                  <Clock className="w-6 h-6 mx-auto mb-1 text-green-400" />
                  <div className="text-sm font-medium">{selectedGame.duration}</div>
                  <div className="text-xs text-gray-400">Duración</div>
                </div>
                <div className="text-center bg-white/5 rounded-xl p-3">
                  <Trophy className="w-6 h-6 mx-auto mb-1 text-yellow-400" />
                  <div className="text-sm font-medium">{selectedGame.difficulty}</div>
                  <div className="text-xs text-gray-400">Dificultad</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedGame.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm border border-purple-400/20">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="text-center">
                <span className="text-sm text-gray-400">
                  Categoría: {data.categories.find(c => c.id === selectedGame.category)?.icon}{' '}
                  {data.categories.find(c => c.id === selectedGame.category)?.name}
                </span>
              </div>

              <button
                onClick={() => setSelectedGame(null)}
                className="w-full mt-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-medium hover:from-purple-500 hover:to-blue-500 transition-all"
              >
                Cerrar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-white/10">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl">🎮</span>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
              {data.site.name}
            </span>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Creado con ❤️ por {data.site.author} | v{data.site.version}
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href={data.site.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors flex items-center gap-1"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a
              href={data.site.social.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#5865F2] transition-colors"
            >
              💬 Discord
            </a>
            <a
              href={`mailto:${data.site.social.contact}`}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ✉️ Contacto
            </a>
          </div>
          <p className="text-gray-500 text-xs mt-6">
            Datos cargados desde /data/games.json
          </p>
        </div>
      </footer>

      {/* Free Fire Floating Widget */}
      <FFWidget
        playerName={data.freefire.playerName}
        playerId={data.freefire.playerId}
        clan={data.freefire.clan}
        status={data.freefire.status}
        discordUrl={data.site.social.discord}
        instructions={data.freefire.instructions}
      />
    </div>
  );
}
