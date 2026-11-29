// Every section opens with the plain question it answers. The heading carries a node
// that sits on the route line and lights up when the reader's marker reaches it.
export function Question({ id, children, intro, end = false, className = '' }) {
  return (
    <div className={`v4-q${end ? ' v4-q--end' : ''} ${className}`} data-lit-scope>
      <h2 id={id} className="v4-q__title">
        <span className="v4-node" data-way aria-hidden="true" />
        {children}
      </h2>
      {intro && <p className="v4-q__intro">{intro}</p>}
    </div>
  )
}
