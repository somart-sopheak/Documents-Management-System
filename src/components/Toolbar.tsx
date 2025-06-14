import { CiSearch } from 'react-icons/ci'

interface FilterOption {
  label: string
  options: string[]
}

interface Props {
  searchTerm: string
  handleSearch: (v: string) => void
  filters: FilterOption[]
  handleFilter: (v: string, l: string) => void
}

const Toolbar: React.FC<Props> = ({ searchTerm, handleSearch, filters, handleFilter }) => {
  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <CiSearch className="text-gray-400 size-5" />
          </div>
          <input
            type="text"
            placeholder="Search for learning path"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 text-gray-800 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="flex gap-3">
          {filters.map((x, index) => (
            <FilterSelect
              key={index}
              label={x.label}
              options={x.options}
              onChange={(value) => handleFilter?.(value, x.label)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

interface FilterSelectProps {
  label: string
  options: string[]
  onChange?: (value: string) => void
}

export const FilterSelect: React.FC<FilterSelectProps> = ({ label, options, onChange }) => {
  return (
    <select
      className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
      onChange={(e) => onChange?.(e.target.value)}
    >
      <option value="default">{label}</option>
      {options.map((option, idx) => (
        <option key={idx} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}

export default Toolbar
