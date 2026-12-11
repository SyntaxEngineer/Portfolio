import { useEffect, useRef } from 'react'
import { FiX } from 'react-icons/fi'
import Tags from './Tags'

export default function WorkDialog({ item, onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      if (element.open) element.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className="work-dialog"
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="dialog-content">
        <button type="button" className="close-button" onClick={onClose} aria-label="Close work details">
          <FiX aria-hidden="true" />
        </button>
        <p className="eyebrow">{item.type}</p>
        <h2 id="dialog-title">{item.title}</h2>
        <div className="dialog-tags">
          <Tags items={item.stack} />
        </div>
        <dl className="work-detail">
          <div>
            <dt>Business Context &amp; Problem</dt>
            <dd>{item.problem}</dd>
          </div>
          <div>
            <dt>Architecture &amp; What I Built</dt>
            <dd>{item.contribution}</dd>
          </div>
          <div>
            <dt>Impact &amp; Verification</dt>
            <dd>{item.verification}</dd>
          </div>
        </dl>
        <p className="example-label">Workflow at a glance</p>
        <ol className="example-flow">
          {item.example.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </dialog>
  )
}
