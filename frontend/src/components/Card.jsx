export default function Card({ children, className = '', ...props }) {
  return (
    <div
      {...props}
      className={`min-w-0 wrap-anywhere rounded-3xl border border-lavender/20 bg-deep-blue
        p-5 text-pure-white shadow-xl sm:p-8 ${className}`}
    >
      {children}
    </div>
  )
}
