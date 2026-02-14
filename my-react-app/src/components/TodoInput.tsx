import { useState } from 'react'

interface TodoInputProps {
  onAdd: (text: string) => void
  darkMode: boolean
}

const TodoInput = ({ onAdd, darkMode }: TodoInputProps) => {
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      onAdd(input.trim())
      setInput('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="What needs to be done?"
        className={`w-full px-6 py-4 pr-14 rounded-2xl text-base md:text-lg outline-none transition-all duration-200 focus:scale-[1.02] ${
          darkMode
            ? 'bg-slate-800 text-red-500 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 shadow-xl'
            : 'bg-white text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-indigo-400 shadow-lg'
        }`}
      />
      <button
        type="submit"
        disabled={!input.trim()}
        className={`absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed ${
          darkMode
            ? 'bg-indigo-600 hover:bg-indigo-500 text-red-500'
            : 'bg-indigo-500 hover:bg-indigo-600 text-red-500'
        } hover:scale-110 active:scale-95`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
      </button>
    </form>
  )
}

export default TodoInput