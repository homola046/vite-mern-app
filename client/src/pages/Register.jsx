import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

import { validateRegister } from '../utils/validateForms';

import { Wrapper } from '../layout/Wrapper';

import FormRow from '../components/FormRow';
import Spinner from '../components/UI/Spinner';
import { Error } from '../components/UI/Error';

import { FiUser, FiMail, FiLock, FiCalendar, FiImage } from 'react-icons/fi';

const Register = () => {
  const { register, uploadAvatar, loading, loadButton } = useAuth();
  const { error, hideError } = useApp();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: '',
    surname: '',
    email: '',
    age: 18,
    image: null,
    password: '',
    confirmPassword: ''
  });

  const [avatarUrl, setAvatarUrl] = useState(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);  const [errors, setErrors] = useState({});
  
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (!values.image) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(values.image);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [values.image]);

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

  const handleFileChange = async (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files && files[0] ? files[0] : null;
      setValues((prev) => ({ ...prev, image: file }));
      setFieldErrors((prev) => ({ ...prev, image: undefined }));
      setPreviewUrl(file ? URL.createObjectURL(file) : null);

      setUploadingAvatar(true);
      const uploadedUrl = await uploadAvatar(file);
      if (uploadedUrl) {
        setAvatarUrl(uploadedUrl);
      }
      setUploadingAvatar(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateRegister(values);
    setFieldErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      console.log('Some input is empty!')
      return;
    }

    const success = await register({
      ...values,
      image: avatarUrl,
    });

    if (success) {
      navigate('/dashboard');
    }
  };

  if (loading) return <Spinner fullPage={true} />;

  return (
    <Wrapper>
        <div style={{
            maxWidth: '540px',
            minWidth: '330px',
            margin: '1rem auto',
            backgroundColor: '#ffffff',
            padding: '0 15px',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1.25rem' }}>
                <h2 style={{ margin: '0 0 0.4rem 0', color: '#0f172a', fontSize: '20px' }}>Client Registration</h2>
                <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>Establish your personal profile at UNDERCODE Artist</p>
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
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <FormRow 
                        label="First Name" 
                        icon={FiUser} 
                        name="name"
                        value={values.name} 
                        onChange={handleChange} 
                        onFocus={handleFocus}
                        placeholder="Arthur" 
                        error={fieldErrors.name} 
                    />
                    <FormRow 
                        label="Surname" 
                        icon={FiUser} 
                        name="surname" 
                        value={values.surname} 
                        onChange={handleChange} 
                        onFocus={handleFocus}
                        placeholder="Pendelton" 
                        error={fieldErrors.surname} 
                    />
                </div>

                <FormRow 
                    label="Email Address" 
                    icon={FiMail} 
                    type="email" 
                    name="email"        
                    value={values.email} 
                    onChange={handleChange} 
                    onFocus={handleFocus}
                    placeholder="arthur.pendelton@domain.com" 
                    error={fieldErrors.email} 
                />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <FormRow 
                        label="Age" 
                        icon={FiCalendar} 
                        type="number" 
                        name="age" 
                        min="1"
                        max="130"
                        value={values.age} 
                        onChange={handleChange} 
                        onFocus={handleFocus}
                        placeholder="18" 
                        error={fieldErrors.age} 
                    />
                    <div>
                        <FormRow 
                            label="Profile Portrait" 
                            icon={FiImage} 
                            type="file" 
                            name="image" 
                            accept="image/*" 
                            onChange={handleFileChange} 
                            onFocus={handleFocus}
                            error={fieldErrors.image} 
                        />
                        {uploadingAvatar && (
                            <p style={{ marginTop: '3px', fontSize: '12px', color: '#b45309' }}>
                                Uploading portrait to Cloudinary...
                            </p>
                        )}

                        {avatarUrl && !uploadingAvatar && (
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '14px',
                                    background: '#faf9f6',
                                    border: '1px solid #e7e5e4',
                                    borderRadius: '8px',
                                    marginBottom: '18px',
                                }}
                            >
                                <img
                                    src={avatarUrl}
                                    alt="Uploaded Avatar"
                                    style={{
                                        width: '50px',
                                        height: '50px',
                                        borderRadius: '50%',
                                        objectFit: 'cover',
                                        border: '2px solid #b45309',
                                    }}
                                />
                                <div>
                                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#166534' }}>
                                        Portrait Ready
                                    </div>
                                    <div style={{ fontSize: '11px', color: '#78716c' }}>
                                        Stored securely on Cloudinary CDN
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <FormRow 
                    label="Password" 
                    icon={FiLock} 
                    type="password" 
                    name="password" 
                    value={values.password} 
                    onChange={handleChange} 
                    onFocus={handleFocus}
                    placeholder="Minimum 6 characters" 
                    error={fieldErrors.password} 
                />
                <FormRow 
                    label="Confirm Password" 
                    icon={FiLock} 
                    type="password" 
                    name="confirmPassword" 
                    value={values.confirmPassword} 
                    onChange={handleChange} 
                    onFocus={handleFocus}
                    placeholder="Repeat your password" 
                    error={fieldErrors.confirmPassword} 
                />

                <button
                    type="submit"
                    disabled={loadButton || uploadingAvatar}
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
                        opacity: loadButton || uploadingAvatar ? 0.65 : 1,
                    }}
                >
                    {uploadingAvatar
                    ? 'Uploading Avatar...'
                    : loadButton
                    ? 'Creating Account...'
                    : 'Complete Registration'}
                </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#475569', fontSize: '0.9rem' }}>
                Already have a client account? <Link to="/login" style={{ color: '#0f172a', fontWeight: '700' }}>Sign In</Link>
            </p>
        </div>
    </Wrapper>
  );
};

export default Register;
