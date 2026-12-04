interface PetHeaderProps {
  title: string
}

function PetHeader({ title }: PetHeaderProps) {
  return (
    <header className="w-full border-b border-amber-900/10 bg-[#FFFDF9]/85 py-6 shadow-[0_4px_20px_-12px_rgba(120,72,40,0.18)] backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-center gap-3 px-4">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-700 ring-1 ring-amber-900/10"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <circle cx="7.5" cy="8.5" r="2" />
            <circle cx="12" cy="6.5" r="2" />
            <circle cx="16.5" cy="8.5" r="2" />
            <circle cx="5.5" cy="13" r="1.75" />
            <path d="M12 11.5c-2.8 0-5 2.1-5 4.6 0 1.6 1.2 2.9 2.8 2.9.9 0 1.5-.3 2.2-.3s1.3.3 2.2.3c1.6 0 2.8-1.3 2.8-2.9 0-2.5-2.2-4.6-5-4.6Z" />
          </svg>
        </span>
        <h1 className="font-display text-center text-4xl font-bold tracking-tight text-stone-900">
          {title}
        </h1>
      </div>
    </header>
  )
}

export default PetHeader
