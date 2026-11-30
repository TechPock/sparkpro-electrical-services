import { AlertCircle } from 'lucide-react'

const controlBase =
  'w-full rounded-xl border bg-white px-4 py-3 text-[0.92rem] text-charcoal placeholder:text-charcoal/35 transition-all duration-200 focus:outline-none focus:ring-4'

export function FormField({
  label,
  name,
  type = 'text',
  as = 'input',
  options = [],
  value,
  onChange,
  onBlur,
  error,
  required = false,
  hint,
  placeholder,
  autoComplete,
  rows = 5,
  className = '',
}) {
  const hasError = Boolean(error)
  const describedBy = [hint ? `${name}-hint` : null, hasError ? `${name}-error` : null]
    .filter(Boolean)
    .join(' ')

  const stateClasses = hasError
    ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
    : 'border-navy-200 hover:border-navy-300 focus:border-electric-500 focus:ring-electric-100'

  const shared = {
    id: name,
    name,
    value,
    onChange,
    onBlur,
    required,
    'aria-invalid': hasError,
    'aria-describedby': describedBy || undefined,
    className: `${controlBase} ${stateClasses} ${className}`,
  }

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 flex items-center gap-1 text-[0.82rem] font-bold text-navy-800">
        {label}
        {required ? (
          <span className="text-red-500" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="text-[0.72rem] font-medium text-charcoal/40">(optional)</span>
        )}
      </label>

      {as === 'textarea' ? (
        <textarea {...shared} rows={rows} placeholder={placeholder} />
      ) : as === 'select' ? (
        <select {...shared} className={`${shared.className} appearance-none bg-[length:0] pr-10 cursor-pointer`}>
          <option value="">Please select…</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input {...shared} type={type} placeholder={placeholder} autoComplete={autoComplete} />
      )}

      {hint && !hasError && (
        <p id={`${name}-hint`} className="mt-1.5 text-[0.76rem] text-charcoal/50">
          {hint}
        </p>
      )}
      {hasError && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-semibold text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

export function CheckboxField({ name, checked, onChange, onBlur, error, label, link }) {
  return (
    <div>
      <div className="flex items-start gap-2.5">
        <input
          id={name}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-navy-300 text-electric-500 accent-electric-500 focus:ring-electric-500"
        />
        <label htmlFor={name} className="cursor-pointer text-[0.83rem] leading-relaxed text-charcoal/75">
          {label} {link}
        </label>
      </div>
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] font-semibold text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}
