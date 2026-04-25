'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Check, Plus, Sparkles, Filter, ArrowUpDown, ChevronDown } from 'lucide-react'
import { storage, type Todo } from '@/lib/storage'
import { SoundProvider, useHoverSound, useSound } from '@/components/SoundProvider'
import { PriorityBadge } from '@/components/PriorityBadge'
import { cn } from '@/lib/utils'

function TodoPageInner() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')
  const [sortBy, setSortBy] = useState<'created' | 'completed' | 'priority' | 'alpha'>('created')
  const [priority, setPriority] = useState<1 | 2 | 3>(2)
  const [showSettings, setShowSettings] = useState(false)
  const [stats, setStats] = useState({ total: 0, completed: 0, active: 0, completion: 0 })

  const { onMouseEnter, onClick, onAdd, onDelete, onComplete } = useHoverSound()
  const { play } = useSound()

  // Load todos and filters on mount and on changes
  useEffect(() => {
    const state = storage.getState()
    setTodos(storage.getTodos())
    setFilter(state.filter)
    setSortBy(state.sortBy)
    setStats(storage.getStats())
  }, [])

  // Update todos and stats when state changes
  const refresh = useCallback(() => {
    setTodos(storage.getTodos())
    setStats(storage.getStats())
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const handleAdd = useCallback(() => {
    if (!input.trim()) return
    onAdd()
    storage.addTodo(input, priority)
    setInput('')
    refresh()
  }, [input, priority, onAdd, refresh])

  const handleToggle = useCallback((id: string) => {
    const todo = storage.toggleTodo(id)
    if (todo?.completed) onComplete()
    refresh()
  }, [onComplete, refresh])

  const handleDelete = useCallback((id: string) => {
    onDelete()
    storage.deleteTodo(id)
    refresh()
  }, [onDelete, refresh])

  const handleFilterChange = useCallback((newFilter: typeof filter) => {
    onClick()
    storage.setFilter(newFilter)
    setFilter(newFilter)
    refresh()
  }, [onClick, refresh])

  const handleSortChange = useCallback((newSort: typeof sortBy) => {
    onClick()
    storage.setSort(newSort)
    setSortBy(newSort)
    refresh()
  }, [onClick, refresh])

  const handleClearCompleted = useCallback(() => {
    onClick()
    const cleared = storage.clearCompleted()
    refresh()
    if (cleared > 0) play('delete')
  }, [onClick, refresh, play])

  // Keyboard shortcut to add
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAdd()
    }
  }

  // Sort button component
  const SortButton = ({ sort, label, icon: Icon }: { sort: typeof sortBy, label: string, icon: any }) => (
    <button
      onClick={() => handleSortChange(sort)}
      onMouseEnter={onMouseEnter}
      className={cn(
        'flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200 font-mono text-xs uppercase tracking-wider',
        sortBy === sort
          ? 'bg-plasma-cyan/30 text-plasma-cyan border border-plasma-cyan/50 shadow-[0_0_15px_rgba(0,245,255,0.4)]'
          : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white'
      )}
    >
      <Icon size={14} />
      <span>{label}</span>
    </button>
  )

  return (
    <div className="min-h-screen flex flex-col items-center justify-start pt-8 md:pt-16 px-4 pb-12">
      {/* HERO SECTION */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl text-center mb-12"
      >
        {/* Title with gradient */}
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-4">
          <span className="block bg-gradient-to-r from-plasma-cyan via-white to-plasma-magenta bg-clip-text text-transparent animate-gradient-xy">
            CONFLUX
          </span>
          <span className="text-4xl md:text-6xl block mt-1">TODO</span>
        </h1>

        {/* Tagline */}
        <p className="text-white/60 text-sm md:text-base font-mono tracking-widest uppercase">
          Task Management <span className="text-plasma-cyan">►</span> Cyberpunk Edition
        </p>

        {/* Stats panel with glass card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 rounded-2xl glass-card p-6 relative overflow-hidden"
        >
          {/* Decorative glow line */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-plasma-cyan via-plasma-magenta to-plasma-amber" />

          <div className="grid grid-cols-3 gap-4">
            {/* Total */}
            <div className="text-center">
              <div className="text-3xl font-display font-bold text-white">{stats.total}</div>
              <div className="text-xs font-mono text-white/50 uppercase tracking-wider">Total</div>
            </div>
            {/* Active */}
            <div className="text-center">
              <div className="text-3xl font-display font-bold text-plasma-cyan">{stats.active}</div>
              <div className="text-xs font-mono text-white/50 uppercase tracking-wider">Active</div>
            </div>
            {/* Completion */}
            <div className="text-center">
              <div className="text-3xl font-display font-bold text-plasma-magenta">{stats.completion}%</div>
              <div className="text-xs font-mono text-white/50 uppercase tracking-wider">Done</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${stats.completion}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-plasma-cyan to-plasma-magenta shadow-[0_0_10px_#00f5ff]"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* INPUT SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-2xl mb-8"
      >
        <div className="glass-card p-4 md:p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Input */}
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onMouseEnter={onMouseEnter}
                placeholder="Add a new task..."
                className="w-full px-4 py-3 md:py-4 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 font-mono text-sm md:text-base outline-none transition-all duration-200 focus:border-plasma-cyan/50 focus:shadow-[0_0_20px_rgba(0,245,255,0.2)] input-neumorphic"
              />
              {/* Scan line over input */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-plasma-cyan/5 to-transparent opacity-0 focus-within:opacity-100 transition-opacity" />
            </div>

            {/* Priority selector */}
            <div className="flex gap-1 bg-black/30 rounded-xl p-1 border border-white/5">
              {([1, 2, 3] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    onClick()
                    setPriority(p)
                  }}
                  onMouseEnter={onMouseEnter}
                  className={cn(
                    'px-3 py-2 rounded-lg transition-all duration-200',
                    priority === p
                      ? p === 1
                        ? 'bg-plasma-cyan/30 text-plasma-cyan shadow-[0_0_12px_rgba(0,245,255,0.4)]'
                        : p === 2
                        ? 'bg-plasma-amber/30 text-plasma-amber shadow-[0_0_12px_rgba(255,184,108,0.4)]'
                        : 'bg-plasma-magenta/30 text-plasma-magenta shadow-[0_0_12px_rgba(255,0,255,0.4)]'
                      : 'bg-transparent text-white/50 hover:text-white hover:bg-white/5'
                  )}
                >
                  {p === 1 ? 'L' : p === 2 ? 'M' : 'H'}
                </button>
              ))}
            </div>

            {/* Add button */}
            <button
              onClick={handleAdd}
              onMouseEnter={onMouseEnter}
              disabled={!input.trim()}
              className="md:w-16 h-12 md:h-auto relative group btn-3d bg-gradient-to-br from-plasma-cyan to-plasma-cyan/70 rounded-xl flex items-center justify-center text-black font-bold disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Plus size={24} className="transition-transform group-hover:rotate-90 duration-300" />
              <span className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>

          {/* Quick tips */}
          <div className="mt-4 flex items-center justify-between text-white/30 text-xs font-mono">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Sparkles size={12} />
                Press Enter to add
              </span>
              <span>•</span>
              <span>Priority affects visual styling</span>
            </div>
            <button
              onClick={() => setShowSettings(!showSettings)}
              onMouseEnter={onMouseEnter}
              className="hover:text-white transition-colors"
            >
              <Filter size={14} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* FILTERS & SORT */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl mb-8 overflow-hidden"
          >
            <div className="glass-card p-4 flex flex-wrap items-center justify-between gap-4">
              {/* Filter buttons */}
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-xs font-mono uppercase mr-2 hidden sm:inline">Filter</span>
                {(['all', 'active', 'completed'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => handleFilterChange(f)}
                    onMouseEnter={onMouseEnter}
                    className={cn(
                      'px-4 py-2 rounded-lg text-sm font-mono uppercase transition-all duration-200',
                      filter === f
                        ? 'bg-white/10 text-white border border-white/20'
                        : 'text-white/50 hover:text-white hover:bg-white/5'
                    )}
                  >
                    {f === 'all' ? 'All' : f === 'active' ? 'Active' : 'Done'}
                  </button>
                ))}
              </div>

              {/* Sort buttons */}
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-xs font-mono uppercase mr-2 hidden sm:inline">Sort</span>
                <SortButton sort="created" label="Newest" icon={Sparkles} />
                <SortButton sort="priority" label="Priority" icon={ArrowUpDown} />
                <SortButton sort="alpha" label="A-Z" icon={ChevronDown} />
              </div>

              {/* Clear completed */}
              {stats.completed > 0 && (
                <button
                  onClick={handleClearCompleted}
                  onMouseEnter={onMouseEnter}
                  className="text-red-400/80 hover:text-red-400 text-sm font-mono uppercase flex items-center gap-1 px-3 py-2 border border-red-500/20 hover:bg-red-500/10 rounded-lg transition-all"
                >
                  <Trash2 size={14} />
                  Clear
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TODO LIST */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-2xl"
      >
        <AnimatePresence mode="popLayout">
          {todos.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4 opacity-50">✧</div>
              <h3 className="text-xl font-display text-white/60 mb-2">No tasks yet</h3>
              <p className="text-white/40 text-sm font-mono">
                Add your first task above — a clean slate awaits.
              </p>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {todos.map((todo, index) => (
                <motion.div
                  key={todo.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, x: -100 }}
                  transition={{
                    layout: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                  whileHover={{ scale: 1.01 }}
                  className="group"
                >
                  <div
                    className={cn(
                      'glass-card p-4 md:p-5 transition-all duration-300 cursor-pointer',
                      todo.completed && 'opacity-60'
                    )}
                    onClick={() => handleToggle(todo.id)}
                    onMouseEnter={onMouseEnter}
                  >
                    <div className="flex items-start gap-4">
                      {/* Custom animated checkbox */}
                      <div className="relative mt-0.5">
                        <motion.div
                          animate={todo.completed ? { scale: [1, 1.2, 1] } : {}}
                          transition={{ duration: 0.2 }}
                        >
                          <div
                            className={cn(
                              'w-6 h-6 rounded-lg border-2 transition-all duration-300 flex items-center justify-center',
                              todo.completed
                                ? 'bg-gradient-to-br from-plasma-cyan to-plasma-magenta border-transparent shadow-[0_0_15px_rgba(0,245,255,0.5)]'
                                : 'border-white/30 group-hover:border-plasma-cyan/50 group-hover:shadow-[0_0_10px_rgba(0,245,255,0.3)]'
                            )}
                          >
                            {todo.completed && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                              >
                                <Check size={14} className="text-black" strokeWidth={3} />
                              </motion.div>
                            )}
                          </div>
                        </motion.div>
                        {/* Completion glow ring */}
                        {todo.completed && (
                          <div className="absolute inset-0 rounded-lg border border-plasma-cyan/30 animate-pulse" />
                        )}
                      </div>

                      {/* Todo content */}
                      <div className="flex-1 min-w-0">
                        <p
                          className={cn(
                            'text-base md:text-lg transition-all duration-300 break-words',
                            todo.completed
                              ? 'line-through text-white/40'
                              : 'text-white'
                          )}
                        >
                          {todo.title}
                        </p>

                        {/* Meta info */}
                        <div className="flex items-center gap-3 mt-2">
                          <PriorityBadge priority={todo.priority} size="sm" />

                          {/* Completion timestamp */}
                          {todo.completedAt && (
                            <span className="text-white/30 text-xs font-mono">
                              {new Date(todo.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          )}

                          {/* Deadline (placeholder for future feature) */}
                          <span className="text-white/20 text-xs md:hidden">• ID: {todo.id.slice(0, 4)}</span>
                        </div>
                      </div>

                      {/* Delete button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDelete(todo.id)
                        }}
                        onMouseEnter={onMouseEnter}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* FOOTER GRAPHIC */}
      {todos.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="w-full max-w-2xl mt-8 flex items-center justify-between text-white/20 text-xs font-mono"
        >
          <span>CONFLUX-HOME // v0.9.3-alpha</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-plasma-cyan animate-pulse" />
            SYSTEM ONLINE
          </span>
        </motion.div>
      )}
    </div>
  )
}

export default function TodoPage() {
  return (
    <SoundProvider>
      <TodoPageInner />
    </SoundProvider>
  )
}
