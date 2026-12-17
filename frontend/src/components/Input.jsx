import { useId } from 'react'

export default function Input({
  id, label, hint, error, className = '', 'aria-describedby': describedBy, ...props
}) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const description = [describedBy, hint && `${inputId}-hint`, error && `${inputId}-error`]
    .filter(Boolean).join(' ')

  return (
    <div className="grid min-w-0 gap-2 wrap-anywhere text-ink">
      <label htmlFor={inputId} className="font-medium">{label}</label>
      <input
        aria-invalid={error ? true : undefined}
        {...props}
        id={inputId}
        aria-describedby={description || undefined}
        className={`min-h-12 w-full min-w-0 rounded-xl border border-highlight/60
          bg-canvas px-4 py-2 placeholder:text-ink/70 aria-invalid:border-error
          focus:outline-2 focus:outline-offset-2 focus:outline-brand
          disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      />
      {hint && <p id={`${inputId}-hint`} className="text-sm text-ink/75">{hint}</p>}
      {error && <p id={`${inputId}-error`} role="alert" className="text-sm text-feedback">{error}</p>}
    </div>
  )
}
