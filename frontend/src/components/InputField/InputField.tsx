import './InputField.css';
import React from 'react';

interface Props {
  type?: string;
  placeholder?: string;
  value?: string;
  label?: string;
  icon?: React.ReactNode;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function InputField({ type = 'text', placeholder = '', value = '', label, icon, onChange }: Props) {
  return (
    <div className="field">
      {label && <label className="field-label">{label}</label>}

      <div className="input-wrapper">
        {icon && <span className="field-icon">{icon}</span>}
        <input
          className="input-field"
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
} 