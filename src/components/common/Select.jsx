import FormField from './FormField';
import { useId } from 'react';
export default function Select({ label, error, children, ...props }) {
  const generatedId = useId();
  const id = props.id || generatedId;
  return <FormField label={label} error={error} id={id}><select id={id} className="md3-input" {...props}>{children}</select></FormField>;
}
