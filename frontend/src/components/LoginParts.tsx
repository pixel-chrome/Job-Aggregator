import { useState, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { AuthenticateButton } from './LargeButton';
import { RememberButton } from './ToggleButton';
import { LockSvg } from '../asset/Lock';
import { MailSvg } from '../asset/Mail';
import { EyeSvg } from '../asset/Eye';

export function HeroSection() {
  return (
    <motion.div
      className="col-span-12 lg:col-span-7"
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >

      <h1
        style={{
          fontSize: 'clamp(3.5rem, 8vw, 7rem)',
          fontWeight: 900,
          lineHeight: '0.86',
          letterSpacing: '-0.045em',
          color: '#fff',
          textTransform: 'uppercase',
        }}
      >
        Sign in to<br />
        the <span style={{ color: '#58A6FF', textShadow: '0 0 40px rgba(88,166,255,0.5)' }}>Feed</span>.
      </h1>

      <div
        className="mt-10 max-w-md"
        style={{ fontSize: '0.85rem', lineHeight: '1.6', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.01em' }}
      >
        Curated engineering opportunities. Live intelligence.
        Stack-matched signal — zero noise. Built for operators who ship.
      </div>
    </motion.div>
  );
}

type AuthFieldProps = {
  label: string;
  icon: ElementType<{ size?: number; style?: CSSProperties }>;
  isActive: boolean;
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  type: string;
  placeholder: string;
  letterSpacing: string;
  endAdornment?: ReactNode;
};

export function AuthField({
  label,
  icon: Icon,
  isActive,
  value,
  onChange,
  onFocus,
  onBlur,
  type,
  placeholder,
  letterSpacing,
  endAdornment,
}: AuthFieldProps) {
  return (
    <div>
      {label ? (
        <label className="block mb-2" style={{ fontSize: '0.55rem', fontWeight: 900, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.55)' }}>
          {label}
        </label>
      ) : null}
      <div
        className="relative flex items-center"
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: isActive ? '1px solid #58A6FF' : '1px solid rgba(255,255,255,0.08)',
          borderRadius: '2px',
          boxShadow: isActive ? '0 0 0 4px rgba(88,166,255,0.08), 0 0 24px -4px rgba(88,166,255,0.4)' : 'none',
          transition: 'all .25s ease',
        }}
      >
        <Icon
          size={14}
          style={{ color: isActive ? '#58A6FF' : 'rgba(255,255,255,0.4)', marginLeft: '14px', transition: 'color .25s' }}
        />
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none px-3 py-3.5"
          style={{ fontSize: '0.85rem', color: '#fff', letterSpacing }}
        />
        {endAdornment}
      </div>
    </div>
  );
}

type SocialButtonProps = {
  icon: ElementType<{ size?: number }>;
  label: string;
};

export function SocialButton({ icon: Icon, label }: SocialButtonProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -1, borderColor: 'rgba(255,255,255,0.2)' }}
      className="flex items-center justify-center gap-2 py-3"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '2px',
        color: 'rgba(255,255,255,0.85)',
        fontSize: '0.62rem',
        fontWeight: 900,
        letterSpacing: '0.24em',
      }}
    >
      <Icon size={13} />
      {label}
    </motion.button>
  );
}

export function LoginCard() {
  return (
    <motion.div
      className="col-span-12 lg:col-span-5"
      initial={{ x: 40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="relative"
        style={{
          background: 'linear-gradient(180deg, rgba(20,20,22,0.92) 0%, rgba(10,10,11,0.96) 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '4px',
          padding: '40px 36px',
          boxShadow: '0 40px 80px -20px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        <div className="absolute top-2 left-2 w-3 h-3 border-l border-t border-white/30" />
        <div className="absolute top-2 right-2 w-3 h-3 border-r border-t border-white/30" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-l border-b border-white/30" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-r border-b border-white/30" />

        <div className="flex items-center justify-between mb-7">
          <div style={{ fontSize: '0.6rem', fontWeight: 900, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.45)' }}>
            LOGIN_FORM
          </div>
        </div>

        <LoginFields />
      </div>
    </motion.div>
  );
}

function LoginFields() {
  return (
    <>
      <LoginFormBody />
      <LoginFooter />
    </>
  );
}

function LoginFormBody() {
  return <LoginFormFields />;
}

function LoginFooter() {
  return (
    <div className="mt-7 text-center">
      <span style={{ fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.4)' }}>
        NO_ACCOUNT ?{' '}
      </span>
      <button
        style={{ fontSize: '0.62rem', fontWeight: 900, letterSpacing: '0.22em', color: '#fff' }}
        className="hover:text-[#58A6FF] transition-colors underline-offset-4 hover:underline"
      >
        CREATE_ACCOUNT
      </button>
    </div>
  );
}

function LoginFormFields() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  
  const [activeField, setActiveField] = useState<'email' | 'password' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(`❌ Erreur: ${data.message}`);
      } else {
        alert("✅ AUTHENTICATED");
        localStorage.setItem('token', data.token);
        navigate('/');
      }
    } catch (error) {
      alert("📡 Server offline. Check backend.");
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <AuthField
        label="EMAIL_ADDRESS"
        icon={MailSvg}
        isActive={activeField === 'email'}
        value={email}
        onChange={setEmail} // On met à jour l'email
        onFocus={() => setActiveField('email')}
        onBlur={() => setActiveField(null)}
        type="email"
        placeholder="operator@gmail.com"
        letterSpacing="0.01em"
      />

      <PasswordSection 
        value={password} 
        onChange={setPassword}
        isActive={activeField === 'password'}
        onFocus={() => setActiveField('password')}
        onBlur={() => setActiveField(null)}
      />

      <div className="flex items-center gap-2.5 pt-1">
        <RememberButton checked={remember} onToggle={() => setRemember(current => !current)} />
        <span style={{ fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.22em', color: 'rgba(255,255,255,0.55)' }}>
          REMEMBER
        </span>
      </div>

      <AuthenticateButton name="AUTHENTICATE" />
    </form>
  );
}

type PasswordSectionProps = {
  value: string;
  onChange: (val: string) => void;
  isActive: boolean;
  onFocus: () => void;
  onBlur: () => void;
};

function PasswordSection({ value, onChange, isActive, onFocus, onBlur }: PasswordSectionProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label style={{ fontSize: '0.55rem', fontWeight: 900, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.55)' }}>
          PASSWORD
        </label>
        <button type="button" className="..." >FORGOT_PASSWORD ?</button>
      </div>

      <AuthField
        label=""
        icon={LockSvg}
        isActive={isActive}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        type="password"
        placeholder="••••••••••••"
        letterSpacing="0.08em"
        endAdornment={
          <button type="button" className="px-3.5 py-3.5" style={{ color: 'rgba(255,255,255,0.5)' }}>
            <EyeSvg size={14} />
          </button>
        }
      />
    </div>
  );
}