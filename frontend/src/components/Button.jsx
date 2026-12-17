const variants = {
  primary: 'bg-cyan-life text-midnight enabled:hover:bg-pure-white',
  secondary: 'bg-light-violet text-pure-white enabled:hover:bg-light-violet/80',
  outline: 'border border-cyan-life text-cyan-life enabled:hover:bg-cyan-life/10',
}

export default function Button({
  variant = 'primary', type = 'button', className = '', children, ...props
}) {
  return (
    <button
      {...props}
      type={type}
      className={`min-h-11 max-w-full wrap-anywhere cursor-pointer rounded-xl px-5 py-2.5 font-semibold
        transition-colors focus-visible:outline-2 focus-visible:outline-offset-4
        focus-visible:outline-pure-white disabled:cursor-not-allowed disabled:opacity-60
        ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
