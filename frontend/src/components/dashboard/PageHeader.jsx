const PageHeader = ({ title, description, actions, demo = true }) => (
  <div className="page-header-dashboard">
    <div>
      <div className="title-row"><h1>{title}</h1>{demo && <span className="demo-badge">DEMO</span>}</div>
      {description && <p>{description}</p>}
    </div>
    {actions && <div className="page-actions">{actions}</div>}
  </div>
)
export default PageHeader
