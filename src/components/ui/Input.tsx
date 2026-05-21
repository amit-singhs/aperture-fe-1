interface InputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: React.ReactNode;
  hint?: string;
  optional?: boolean;
  masked?: boolean;
  sensitive?: boolean;
  error?: string;
}

export function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  icon,
  hint,
  optional,
  masked,
  sensitive,
  error,
}: InputProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && (
        <label
          style={{
            fontSize: 11,
            fontWeight: 500,
            color: 'var(--text2)',
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span>{label}</span>
          {optional && (
            <span
              style={{
                textTransform: 'none',
                fontSize: 10,
                color: 'var(--text3)',
                letterSpacing: 0,
                fontWeight: 400,
              }}
            >
              optional
            </span>
          )}
          {sensitive && (
            <span
              style={{
                textTransform: 'none',
                fontSize: 10,
                color: 'var(--accent)',
                letterSpacing: 0,
                fontWeight: 400,
              }}
            >
              🔒 sensitive
            </span>
          )}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {icon && (
          <span
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text3)',
              fontSize: 13,
              pointerEvents: 'none',
            }}
          >
            {icon}
          </span>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value ?? ''}
          onChange={onChange}
          style={{
            width: '100%',
            padding: icon ? '10px 14px 10px 36px' : '10px 14px',
            background: 'var(--surface3)',
            border: `1px solid ${error ? 'var(--red)' : 'var(--border2)'}`,
            borderRadius: 8,
            color: 'var(--text)',
            fontSize: 13,
            fontFamily: masked ? 'var(--font-mono)' : 'var(--font-body)',
            transition: 'border-color 0.15s',
          }}
          onFocus={(e) => {
            if (!error) e.target.style.borderColor = 'oklch(0.68 0.18 32 / 0.6)';
          }}
          onBlur={(e) => {
            if (!error) e.target.style.borderColor = 'var(--border2)';
          }}
        />
      </div>
      {hint && !error && (
        <span style={{ fontSize: 11, color: 'var(--text3)' }}>{hint}</span>
      )}
      {error && <span style={{ fontSize: 11, color: 'var(--red)' }}>{error}</span>}
    </div>
  );
}

interface TextareaProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  hint?: string;
  optional?: boolean;
  rows?: number;
}

export function Textarea({
  label,
  placeholder,
  value,
  onChange,
  hint,
  optional,
  rows = 3,
}: TextareaProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && (
        <label
          style={{
            fontSize: 11,
            fontWeight: 500,
            color: 'var(--text2)',
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
          }}
        >
          {label}{' '}
          {optional && (
            <span
              style={{
                textTransform: 'none',
                fontSize: 10,
                color: 'var(--text3)',
                letterSpacing: 0,
              }}
            >
              optional
            </span>
          )}
        </label>
      )}
      <textarea
        rows={rows}
        placeholder={placeholder}
        value={value ?? ''}
        onChange={onChange}
        style={{
          width: '100%',
          padding: '10px 14px',
          background: 'var(--surface3)',
          border: '1px solid var(--border2)',
          borderRadius: 8,
          color: 'var(--text)',
          fontSize: 13,
          fontFamily: 'var(--font-body)',
          resize: 'vertical',
          lineHeight: 1.5,
          transition: 'border-color 0.15s',
        }}
        onFocus={(e) => (e.target.style.borderColor = 'oklch(0.68 0.18 32 / 0.6)')}
        onBlur={(e) => (e.target.style.borderColor = 'var(--border2)')}
      />
      {hint && <span style={{ fontSize: 11, color: 'var(--text3)' }}>{hint}</span>}
    </div>
  );
}

interface SelectProps {
  label?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: (string | { value: string; label: string })[];
  optional?: boolean;
}

export function Select({ label, value, onChange, options, optional }: SelectProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && (
        <label
          style={{
            fontSize: 11,
            fontWeight: 500,
            color: 'var(--text2)',
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
          }}
        >
          {label}{' '}
          {optional && (
            <span
              style={{
                textTransform: 'none',
                fontSize: 10,
                color: 'var(--text3)',
                letterSpacing: 0,
              }}
            >
              optional
            </span>
          )}
        </label>
      )}
      <select
        value={value ?? ''}
        onChange={onChange}
        style={{
          width: '100%',
          padding: '10px 36px 10px 14px',
          background: 'var(--surface3)',
          border: '1px solid var(--border2)',
          borderRadius: 8,
          color: 'var(--text)',
          fontSize: 13,
          fontFamily: 'var(--font-body)',
          cursor: 'pointer',
          appearance: 'none',
          backgroundImage:
            'linear-gradient(45deg,transparent 50%,rgba(255,255,255,0.45) 50%),linear-gradient(135deg,rgba(255,255,255,0.45) 50%,transparent 50%)',
          backgroundPosition: 'calc(100% - 14px) 50%,calc(100% - 9px) 50%',
          backgroundSize: '5px 5px,5px 5px',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {options.map((o) => {
          const val = typeof o === 'object' ? o.value : o;
          const lbl = typeof o === 'object' ? o.label : o;
          return (
            <option key={val} value={val} style={{ background: '#18255c', color: '#fff' }}>
              {lbl}
            </option>
          );
        })}
      </select>
    </div>
  );
}

interface ToggleProps {
  label?: string;
  hint?: string;
  value: boolean;
  onChange: (v: boolean) => void;
}

export function Toggle({ label, hint, value, onChange }: ToggleProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 14,
        padding: '10px 0',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        {label && <div style={{ fontSize: 13, color: 'var(--text)' }}>{label}</div>}
        {hint && (
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2, lineHeight: 1.4 }}>
            {hint}
          </div>
        )}
      </div>
      <button
        onClick={() => onChange(!value)}
        style={{
          width: 36,
          height: 20,
          borderRadius: 99,
          background: value ? 'var(--accent)' : 'rgba(255,255,255,0.15)',
          border: 'none',
          cursor: 'pointer',
          padding: 2,
          transition: 'background 0.15s',
          position: 'relative',
          flexShrink: 0,
          marginTop: 2,
        }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: '#fff',
            transition: 'transform 0.18s',
            transform: value ? 'translateX(16px)' : 'translateX(0)',
          }}
        />
      </button>
    </div>
  );
}

export default Input;
