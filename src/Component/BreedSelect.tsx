import type { ChangeEvent } from 'react'

interface BreedSelectProps {
  breeds: string[]
  selectedBreed: string
  onBreedChange: (breed: string) => void
}

function BreedSelect({ breeds, selectedBreed, onBreedChange }: BreedSelectProps) {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onBreedChange(e.target.value)
  }

  const capitalize = (text: string) =>
    text.charAt(0).toUpperCase() + text.slice(1)

  return (
    <div className="relative w-64">
      <select
        value={selectedBreed}
        onChange={handleChange}
        className="w-full cursor-pointer appearance-none rounded-xl border border-amber-900/15 bg-[#FFFDF9] py-2.5 pr-10 pl-4 text-sm font-medium text-stone-700 shadow-[0_6px_18px_-8px_rgba(120,72,40,0.2)] transition-all hover:border-amber-700/35 focus:border-amber-600 focus:ring-4 focus:ring-amber-500/15 focus:outline-none"
      >
        <option value="">Select a breed</option>
        {breeds.map((breed) => (
          <option key={breed} value={breed}>
            {capitalize(breed)}
          </option>
        ))}
      </select>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-amber-800/60"
      >
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4"
        >
          <path
            fillRule="evenodd"
            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </span>
    </div>
  )
}

export default BreedSelect
