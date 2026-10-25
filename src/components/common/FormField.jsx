export default function FormField({ label, error, id, children }) {
  return <div className="md3-input-group"><label className="md3-input-label" htmlFor={id}>{label}</label>{children}{error && <small className="field-error">{error}</small>}</div>;
}
