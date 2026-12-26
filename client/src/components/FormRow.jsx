const FormRow = ({ label, icon: Icon, type = 'text', name, value, onChange, onFocus, placeholder, min, max, error, accept }) => {
  return (
    <div style={{ marginBottom: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      {label && (
        <label htmlFor={name} style={{ fontSize: '0.875rem', fontWeight: '600', color: '#1e293b', letterSpacing: '0.3px' }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {Icon && (
          <Icon style={{ position: 'absolute', left: '12px', color: '#64748b', fontSize: '1.1rem' }} />
        )}
        <input
          id={name}
          type={type}
          name={name}
          value={type === 'file' ? undefined : value}
          onChange={onChange}
          onFocus={onFocus}
          placeholder={placeholder}
          accept={accept}
          min={min}
          max={max}
          style={{
            width: '100%',
            height:'40px',
            padding: '7px 10px 7px 35px',
            border: `1px solid ${error ? '#cc0000' : '#cbd5e1'}`,
            borderRadius: '4px',
            fontSize: '0.95rem',
            color: '#0f172a',
            background: '#fff',
            outline: 'none',
          }}
        />
      </div>
      {error && <span style={{ color: '#dc2626', fontSize: '0.8rem', marginTop: '2px' }}>{error}</span>}
    </div>
  );
};

export default FormRow;
