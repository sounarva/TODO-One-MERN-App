import React from 'react';

export default function FormInput({label, type='text', name, value, onChange}) {
  return (
    <div className="form-row">
      <label>{label}</label>
      <input type={type} name={name} value={value} onChange={onChange} />
    </div>
  );
}
