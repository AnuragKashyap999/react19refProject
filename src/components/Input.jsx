import React from 'react';

function Input({
  className = "",
  type = "text",
  label,
  ref,
  ...props
}) {
  return (
    <div>
      {label && <label htmlFor={label}>{label}</label>}

      <input
        id={label}
        ref={ref}
        type={type}
        className={className}
        {...props}
      />
    </div>
  );
}

export default Input;