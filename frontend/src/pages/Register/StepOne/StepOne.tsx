import './StepOne.css';
import InputField from '../../../components/InputField/InputField';
import Button from '../../../components/Button/Button';

interface Props {
  next: () => void;
  update: (data: any) => void;
  data?: any;
}

export default function StepOne({ next, update, data }: Props) {
  return (
    <div className="step">
      <h2>Basic Info 🌍</h2>

      <InputField label="First Name" placeholder="e.g. Alex" value={data?.firstName || ''} onChange={e => update({ firstName: e.target.value })} />
      <InputField label="Last Name" placeholder="e.g. Martinez" value={data?.lastName || ''} onChange={e => update({ lastName: e.target.value })} />
      <InputField label="Email" placeholder="you@example.com" value={data?.email || ''} onChange={e => update({ email: e.target.value })} />

      <div className="step-buttons">
        <Button text="Next" onClick={next} />
      </div>
    </div>
  );
}  