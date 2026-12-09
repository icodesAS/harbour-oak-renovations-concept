import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={cn('size-8 shrink-0', className)}
    >
      <rect x="2" y="2" width="176" height="176" rx="36" fill="#1A1816" stroke="#3A3530" strokeWidth="4" />
      <path
        d="M36 78L90 36L144 78"
        stroke="#B58B5C"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M56 78V142" stroke="#F2EFEA" strokeWidth="12" strokeLinecap="round" />
      <path d="M124 78V142" stroke="#F2EFEA" strokeWidth="12" strokeLinecap="round" />
      <path d="M56 108H124" stroke="#B58B5C" strokeWidth="11" strokeLinecap="round" />
      <path
        d="M74 142C74 131 81 124 90 124C99 124 106 131 106 142"
        stroke="#B58B5C"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  )
}
