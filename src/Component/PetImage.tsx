interface PetImageProps {
  image: string
  breed: string
}

function PetImage({ image, breed }: PetImageProps) {
  if (!breed) {
    return (
      <div className="flex h-96 w-full max-w-md flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-amber-900/20 bg-[#FFFDF9]/75 px-6 text-center shadow-[inset_0_2px_12px_rgba(120,72,40,0.04)]">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100/80 text-amber-700"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z"
            />
          </svg>
        </span>
        <p className="text-sm font-medium text-stone-500">
          Pick a breed to see its picture
        </p>
      </div>
    )
  }

  const formattedBreed = breed.charAt(0).toUpperCase() + breed.slice(1)

  return (
    <div className="relative h-96 w-full max-w-md overflow-hidden rounded-3xl bg-[#FFFDF9] p-2.5 shadow-[0_22px_50px_-15px_rgba(120,72,40,0.24)] ring-1 ring-amber-900/10">
      <img
        src={image}
        alt={breed}
        className="h-full w-full rounded-2xl object-cover"
      />
      <span className="absolute bottom-5 left-5 rounded-full bg-stone-900/70 px-3.5 py-1 text-xs font-medium tracking-wide text-amber-50 backdrop-blur-md">
        {formattedBreed}
      </span>
    </div>
  )
}

export default PetImage
