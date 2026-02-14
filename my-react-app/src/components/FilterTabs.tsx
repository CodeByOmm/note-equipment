type FilterType = 'all' | 'active' | 'completed'

interface FilterTabsProps {
  currentFilter: FilterType
  onFilterChange: (filter: FilterType) => void
  darkMode: boolean
  counts: {
    all: number
    active: number
    completed: number
  }
}

const FilterTabs = ({ currentFilter, onFilterChange, darkMode, counts }: FilterTabsProps) => {
  const tabs: { key: FilterType; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'active', label: 'Active', count: counts.active },
    { key: 'completed', label: 'Completed', count: counts.completed }
  ]

  return (
    <div className={`flex gap-2 p-2 rounded-2xl ${
      darkMode ? 'bg-slate-800' : 'bg-white shadow-md'
    }`}>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onFilterChange(tab.key)}
          className={`flex-1 px-4 py-2.5 rounded-xl font-medium transition-all duration-200 hover:scale-105 ${
            currentFilter === tab.key
              ? darkMode
                ? 'bg-indigo-600 text-blue-600 shadow-lg'
                : 'bg-indigo-500 text-blue-500 shadow-lg'
              : darkMode
              ? 'text-slate-400 hover:bg-slate-700'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <span>{tab.label}</span>
          {tab.count > 0 && (
            <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
              currentFilter === tab.key
                ? darkMode
                  ? 'bg-blue-700/20'
                  : 'bg-blue-600/20'
                : darkMode
                ? 'bg-slate-700'
                : 'bg-slate-200'
            }`}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

export default FilterTabs