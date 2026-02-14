import TodoItem from './TodoItem'
import type { Todo } from '../App'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newText: string) => void
  darkMode: boolean
}

const TodoList = ({ todos, onToggle, onDelete, onEdit, darkMode }: TodoListProps) => {
  if (todos.length === 0) {
    return (
      <div className={`text-center py-16 px-4 rounded-2xl ${
        darkMode ? 'bg-slate-800/50' : 'bg-white/50'
      } backdrop-blur-sm`}>
        <div className="text-6xl mb-4">📝</div>
        <h3 className={`text-xl font-semibold mb-2 ${
          darkMode ? 'text-slate-300' : 'text-slate-700'
        }`}>
          No equipment items yet
        </h3>
        <p className={`${
          darkMode ? 'text-slate-500' : 'text-slate-500'
        }`}>
          Add an equipment item above to get started!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {todos.map((todo, index) => (
        <div
          key={todo.id}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
            darkMode={darkMode}
          />
        </div>
      ))}
    </div>
  )
}

export default TodoList