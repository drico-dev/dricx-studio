import mark from '../assets/dricx-mark.png'
import icon from '../assets/dricx-icon.png'

// variant "light" : sur fond clair (marque bleue) — "dark" : sur fond foncé (icône)
export default function Logo({ variant = 'light', className = '' }) {
  const onDark = variant === 'dark'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={onDark ? icon : mark}
        alt=""
        className={onDark ? 'h-10 w-10 rounded-xl' : 'h-9 w-auto'}
      />
      <span className="flex flex-col leading-none">
        <span className={`text-[22px] font-extrabold wide tracking-tight ${onDark ? 'text-white' : 'text-navy'}`}>
          Dricx
        </span>
        <span className={`text-[11px] font-semibold tracking-[0.42em] ${onDark ? 'text-cyan' : 'text-royal'}`}>
          STUDIO
        </span>
      </span>
      <span className="sr-only">Dricx Studio</span>
    </span>
  )
}
