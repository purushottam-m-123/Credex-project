import { AlertCircle } from 'lucide-react'
import Button from './Button'

const ErrorState = ({ title = 'Something went wrong', message, onRetry }) => (
  <div className="error-state" role="alert">
    <AlertCircle size={28} />
    <h2>{title}</h2>
    <p>{message}</p>
    {onRetry && <Button variant="secondary" onClick={onRetry}>Try again</Button>}
  </div>
)
export default ErrorState
