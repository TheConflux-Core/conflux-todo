// Local storage wrapper with zustand-like API but using localStorage directly
// Optimistic, atomic operations with JSON safety

const STORAGE_KEY = 'conflux-todo-data'

interface Todo {
  id: string
  title: string
  completed: boolean
  createdAt: number
  completedAt?: number
  priority: 1 | 2 | 3 // 1 = low, 2 = medium, 3 = high
  tags?: string[]
}

interface TodoState {
  todos: Todo[]
  filter: 'all' | 'active' | 'completed'
  sortBy: 'created' | 'completed' | 'priority' | 'alpha'
}

// Generate unique IDs
const uid = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

// Load from localStorage
function loadState(): TodoState {
  if (typeof window === 'undefined') {
    return { todos: [], filter: 'all', sortBy: 'created' }
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { todos: [], filter: 'all', sortBy: 'created' }
    return JSON.parse(raw)
  } catch (e) {
    console.warn('Failed to parse localStorage:', e)
    return { todos: [], filter: 'all', sortBy: 'created' }
  }
}

// Save to localStorage
function saveState(state: TodoState) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (e) {
    console.warn('Failed to save localStorage:', e)
  }
}

// Clone deeply for immutability
function clone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj))
}

const state = loadState()

export const storage = {
  // Read entire state
  getState(): TodoState {
    return loadState()
  },

  // Set filter
  setFilter(filter: 'all' | 'active' | 'completed') {
    const newState = clone(state)
    newState.filter = filter
    saveState(newState)
    state.filter = filter
  },

  // Set sort
  setSort(sortBy: 'created' | 'completed' | 'priority' | 'alpha') {
    const newState = clone(state)
    newState.sortBy = sortBy
    saveState(newState)
    state.sortBy = sortBy
  },

  // Add new todo
  addTodo(title: string, priority: 1 | 2 | 3 = 2, tags: string[] = []): Todo {
    const todo: Todo = {
      id: uid(),
      title: title.trim(),
      completed: false,
      createdAt: Date.now(),
      priority,
      tags,
    }

    const newState = clone(state)
    newState.todos.unshift(todo)
    saveState(newState)
    state.todos.unshift(todo)

    return todo
  },

  // Toggle completion
  toggleTodo(id: string): Todo | null {
    const idx = state.todos.findIndex((t) => t.id === id)
    if (idx === -1) return null

    const todo = state.todos[idx]
    const newState = clone(state)
    newState.todos[idx] = {
      ...todo,
      completed: !todo.completed,
      completedAt: !todo.completed ? Date.now() : undefined,
    }

    saveState(newState)
    state.todos[idx] = newState.todos[idx]
    return state.todos[idx]
  },

  // Delete todo
  deleteTodo(id: string): boolean {
    const idx = state.todos.findIndex((t) => t.id === id)
    if (idx === -1) return false

    const newState = clone(state)
    newState.todos.splice(idx, 1)
    saveState(newState)
    state.todos.splice(idx, 1)
    return true
  },

  // Update todo
  updateTodo(id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>): Todo | null {
    const idx = state.todos.findIndex((t) => t.id === id)
    if (idx === -1) return null

    const newState = clone(state)
    newState.todos[idx] = { ...newState.todos[idx], ...updates }
    saveState(newState)
    state.todos[idx] = newState.todos[idx]
    return state.todos[idx]
  },

  // Clear completed
  clearCompleted(): number {
    const before = state.todos.length
    const newState = clone(state)
    newState.todos = newState.todos.filter((t) => !t.completed)
    const cleared = before - newState.todos.length

    saveState(newState)
    state.todos = newState.todos
    return cleared
  },

  // Toggle all
  toggleAll(completed: boolean) {
    const newState = clone(state)
    newState.todos = newState.todos.map((t) => ({
      ...t,
      completed,
      completedAt: completed ? Date.now() : undefined,
    }))
    saveState(newState)
    state.todos = newState.todos
  },

  // Get filtered/sorted todos
  getTodos(): Todo[] {
    let todos = [...state.todos]

    // Filter
    if (state.filter === 'active') todos = todos.filter((t) => !t.completed)
    else if (state.filter === 'completed') todos = todos.filter((t) => t.completed)

    // Sort
    switch (state.sortBy) {
      case 'created':
        todos.sort((a, b) => b.createdAt - a.createdAt)
        break
      case 'completed':
        todos.sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0))
        break
      case 'priority':
        const order = { 3: 0, 2: 1, 1: 2 }
        todos.sort((a, b) => order[a.priority] - order[b.priority])
        break
      case 'alpha':
        todos.sort((a, b) => a.title.localeCompare(b.title))
        break
    }

    return todos
  },

  // Get stats
  getStats() {
    const total = state.todos.length
    const completed = state.todos.filter((t) => t.completed).length
    const active = total - completed
    const completion = total > 0 ? Math.round((completed / total) * 100) : 0
    return { total, completed, active, completion }
  },
}

export type { Todo, TodoState }
