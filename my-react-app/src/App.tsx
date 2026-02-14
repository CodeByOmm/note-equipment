import { useState, useEffect } from 'react'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import FilterTabs from './components/FilterTabs'
import ThemeToggle from './components/ThemeToggle'

export interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

type FilterType = 'all' | 'active' | 'completed'

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [filter, setFilter] = useState<FilterType>('all')
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : false
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: Date.now()
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const editTodo = (id: string, newText: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeTodosCount = todos.filter(todo => !todo.completed).length
  const completedTodosCount = todos.filter(todo => todo.completed).length

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' 
        : 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50'
    }`}>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div>
            <h1 className={`text-4xl md:text-5xl font-bold mb-2 ${
              darkMode ? 'text-white' : 'text-slate-800'
            }`}>
              Equipment List
            </h1>
            <p className={`text-sm md:text-base ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              {activeTodosCount === 0 
                ? '🎉 All equipment checked!' 
                : `${activeTodosCount} equipment item${activeTodosCount !== 1 ? 's' : ''} left`
              }
            </p>
          </div>
          <ThemeToggle darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
        </div>

        {/* Input */}
        <div className="mb-6 animate-slide-up">
          <TodoInput onAdd={addTodo} darkMode={darkMode} />
        </div>

        {/* Filter Tabs */}
        <div className="mb-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <FilterTabs 
            currentFilter={filter} 
            onFilterChange={setFilter}
            darkMode={darkMode}
            counts={{
              all: todos.length,
              active: activeTodosCount,
              completed: completedTodosCount
            }}
          />
        </div>

        {/* Todo List */}
        <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
            darkMode={darkMode}
          />
        </div>

        {/* Clear Completed */}
        {completedTodosCount > 0 && (
          <div className="mt-6 text-center animate-fade-in">
            <button
              onClick={clearCompleted}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-200 hover:scale-105 ${
                darkMode
                  ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  : 'bg-white text-slate-600 hover:bg-slate-100 shadow-md'
              }`}
            >
              Clear {completedTodosCount} equipment item{completedTodosCount !== 1 ? 's' : ''}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App