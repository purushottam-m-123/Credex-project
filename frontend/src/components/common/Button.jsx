import { LoaderCircle } from 'lucide-react'

const Button = ({ children, variant = 'primary', loading = false, className = '', disabled, ...props }) => (
  <button
    type="button"
    className={`btn btn-${variant} ${className}`}
    disabled={disabled || loading}
    {...props}
  >
    {loading && <LoaderCircle className="spin" size={17} aria-hidden="true" />}
    {children}
  </button>
)

export default Button
