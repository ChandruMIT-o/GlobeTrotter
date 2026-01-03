import InputField from "../../../components/InputField/InputField";
import Button from "../../../components/Button/Button";
import "./StepTwo.css";

interface Props {
  next: () => void;
  back: () => void;
  update: (data: any) => void;
  data?: any;
}

export default function StepTwo({ next, back, update, data }: Props) {
  return (
    <div className="step">
      <h3>Location Details ✈️</h3>

      <InputField label="Country" placeholder="e.g. India" value={data?.country || ''} onChange={e => update({ country: e.target.value })} />
      <InputField label="State / Region" placeholder="e.g. Maharashtra" value={data?.state || ''} onChange={e => update({ state: e.target.value })} />
      <InputField label="City" placeholder="e.g. Pune" value={data?.city || ''} onChange={e => update({ city: e.target.value })} />
      <InputField label="Phone" placeholder="+91 98xxxx" value={data?.phone || ''} onChange={e => update({ phone: e.target.value })} />

      <div className="step-buttons">
        <Button text="Back" onClick={back} />
        <Button text="Next" onClick={next} />
      </div>
    </div>
  );
} 
