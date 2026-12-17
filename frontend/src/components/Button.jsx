const variants = {
  primary: 'bg-brand text-canvas enabled:hover:bg-ink',
  secondary: 'bg-light-violet text-pure-white enabled:hover:brightness-90',
  outline: 'border border-brand text-brand enabled:hover:bg-brand/10',
}

export default function Button({
  variant = 'primary', type = 'button', className = '', children, ...props
}) {
  return (
    <button
      {...props}
      type={type}
      className={`min-h-11 max-w-full wrap-anywhere cursor-pointer rounded-xl px-5 py-2.5 font-semibold
        motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-4
        focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-60
        ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
