import FormField from './FormField';
import { useId } from 'react';
export default function TextArea({ label, error, ...props }) {
  const generatedId = useId();
  const id = props.id || generatedId;
  return <FormField label={label} error={error} id={id}><textarea id={id} className="md3-input" rows="4" {...props} /></FormField>;
}
