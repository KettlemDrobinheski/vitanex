export default function Card({ children, className = '', ...props }) {
  return (
    <div
      {...props}
      className={`min-w-0 wrap-anywhere rounded-3xl border border-highlight/20 bg-surface
        p-5 text-ink shadow-xl sm:p-8 ${className}`}
    >
      {children}
    </div>
  )
}
