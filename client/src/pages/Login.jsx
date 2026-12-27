import { useState } from 'react';

import { Link, useNavigate } from 'react-router-dom';

import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

import { validateLogin } from '../utils/validateForms';

import { Wrapper } from '../layout/Wrapper';

import FormRow from '../components/FormRow';
import Spinner from '../components/UI/Spinner';
import { Error } from '../components/UI/Error';

import { FiMail, FiLock } from 'react-icons/fi';

const Login = () => {
  const { login, loading, loadButton } = useAuth();
  const { error, hideError } = useApp();
  
  const navigate = useNavigate();

  const [values, setValues] = useState({
    email: '',
    password: '',
  });

  const [fieldErrors, setFieldErrors] = useState({});

  const handleFocus = (e) => {
    const { name } = e.target;
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  const handleChange = (e) => {
    setValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateLogin(values);
    setFieldErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      console.log('Fill all inputs!')
      return;
    }

    const success = await login(values.email, values.password);
    if (success) {
      navigate('/dashboard');
    }
  };

  if (loading) return <Spinner fullPage={true} text="Loading..." />;

  return (
    <Wrapper>
        <div style={{
                maxWidth: '440px',
                minWidth: '330px',
                margin: '1rem auto',
                backgroundColor: '#ffffff',
                padding: '0 15px',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)'
            }}>
            <div style={{ textAlign: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '1.25rem' }}>
                <h2 style={{ margin: '0 0 0.4rem 0', color: '#0f172a', fontSize: '20px' }}>Client Sign In</h2>
                <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>Access your UNDERCODE Artist private portal</p>
                <div style={{
                    marginTop:'15px'
                }}>
                  {error && (
                      <Error
                          type={error.type}
                          message={error.message}
                          onClose={hideError}
                      />
                  )}
                </div>
            </div>
        
            <form onSubmit={handleSubmit} noValidate>
                <FormRow 
                    label="Email Address" 
                    icon={FiMail} 
                    type="email" 
                    name="email" 
                    value={values.email} 
                    onChange={handleChange} 
                    onFocus={handleFocus}
                    placeholder="your@email.com" 
                    error={fieldErrors.email} 
                />
                <FormRow 
                    label="Password" 
                    icon={FiLock} 
                    type="password" 
                    name="password" 
                    value={values.password} 
                    onChange={handleChange} 
                    onFocus={handleFocus}
                    placeholder="••••••••" 
                    error={fieldErrors.password} 
                />

                <button
                    type="submit"
                    disabled={loadButton}
                    style={{
                        background: '#18181b',
                        color: '#faf9f6',
                        border: '1px solid #18181b',
                        padding: '12px 24px',
                        borderRadius: '6px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        fontSize: '13px',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        width: '100%',
                        marginTop: '6px',
                        opacity: loadButton ? 0.65 : 1,
                    }}
                >
                    {loadButton ? 'Authenticating...' : 'Sign In'}
                </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#475569', fontSize: '0.9rem' }}>
                Do not have an account yet? <Link to="/register" style={{ color: '#0f172a', fontWeight: '700' }}>Register Here</Link>
            </p>
            </div>
    </Wrapper>
  );
};

export default Login;
