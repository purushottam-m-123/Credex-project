const Card = ({ children, className = '', as: Component = 'div', ...props }) => (
  <Component className={`card ${className}`} {...props}>{children}</Component>
)

export default Card
