import { useState } from 'react'
import type { Todo } from '../App'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newText: string) => void
  darkMode: boolean
}

const TodoItem = ({ todo, onToggle, onDelete, onEdit, darkMode }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      onEdit(todo.id, editText.trim())
    } else {
      setEditText(todo.text)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      setEditText(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <div
      className={`group flex items-center gap-3 p-4 rounded-2xl transition-all duration-200 hover:scale-[1.02] animate-fade-in ${
        darkMode
          ? 'bg-slate-800 hover:bg-slate-750 shadow-lg'
          : 'bg-white hover:shadow-xl shadow-md'
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-200 hover:scale-110 ${
          todo.completed
            ? darkMode
              ? 'bg-red-600 border-emerald-600'
              : 'bg-red-500 border-emerald-500'
            : darkMode
            ? 'border-slate-600 hover:border-indigo-500'
            : 'border-slate-300 hover:border-indigo-400'
        }`}
      >
        {todo.completed && (
          <svg xmlns="http://www.w3.org/2000/svg" fill="#000000" width="800px" height="800px" viewBox="0 0 1920 1920">
    <path d="M1827.701 303.065 698.835 1431.801 92.299 825.266 0 917.564 698.835 1616.4 1919.869 395.234z" fill-rule="evenodd"/>
</svg>
        )}
      </button>

      {/* Text */}
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={handleKeyDown}
          autoFocus
          className={`flex-1 px-3 py-1 rounded-lg outline-none ${
            darkMode
              ? 'bg-slate-700 text-white'
              : 'bg-slate-100 text-slate-800'
          }`}
        />
      ) : (
        <span
          onDoubleClick={() => !todo.completed && setIsEditing(true)}
          className={`flex-1 text-base md:text-lg transition-all duration-200 cursor-pointer ${
            todo.completed
              ? darkMode
                ? 'text-slate-500 line-through'
                : 'text-slate-400 line-through'
              : darkMode
              ? 'text-white'
              : 'text-slate-800'
          }`}
        >
          {todo.text}
        </span>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {!todo.completed && !isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
              darkMode
                ? 'hover:bg-slate-700 text-slate-400 hover:text-indigo-400'
                : 'hover:bg-slate-100 text-slate-500 hover:text-indigo-600'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
            </svg>
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
            darkMode
              ? 'hover:bg-red-900/30 text-slate-400 hover:text-red-400'
              : 'hover:bg-red-50 text-slate-500 hover:text-red-600'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default TodoItem