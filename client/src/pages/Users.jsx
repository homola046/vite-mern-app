import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

import { formatCreatedAt } from '../utils/formatCreatedAt';

import { Wrapper } from '../layout/Wrapper';
import Spinner from '../components/UI/Spinner';

import { FiUsers } from 'react-icons/fi';

const Users = () => {
  const { users, fetchallusers, loading } = useAuth();

  useEffect(() => {
    fetchallusers();
  }, []);

  if (loading) return <Spinner fullPage={true} />;

  return (
    <Wrapper>
        <div style={{
                backgroundColor: '#ffffff',
                padding: '2rem',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 15px rgba(15, 23, 42, 0.04)'
            }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                borderBottom: '2px solid #c5a059',
                paddingBottom: '0.85rem',
                marginBottom: '0.75rem'
            }}>
                <FiUsers size={24} color="#0f172a" />
                <h2 style={{ margin: 0, color: '#0f172a', fontSize: '1.65rem' }}>
                    Registered Client Directory ({users?.length || 0})
                </h2>
            </div>
            <p style={{ margin: '0 0 2rem 0', color: '#64748b' }}>
                Complete roster of Aurelia Electro members stored in MongoDB.
            </p>

            {!users || users.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                    No registered clients found in the database.
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '1.5rem'
                }}>
                {users.map((u) => (
                    <div
                        key={u._id}
                        style={{
                            border: '1px solid #e2e8f0',
                            borderRadius: '6px',
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            backgroundColor: '#f8fafc'
                        }}
                    >
                    <img
                        src={u.image || 'https://placeholder.com'}
                        alt={`${u.name} ${u.surname}`}
                        style={{
                            width: '90px',
                            height: '90px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            border: '3px solid #c5a059',
                            marginBottom: '1rem'
                        }}
                    />
                    <h3 style={{ margin: '0 0 0.25rem 0', color: '#0f172a', fontSize: '1.15rem' }}>
                        {u.name} {u.surname}
                    </h3>
                    <p style={{ margin: '0 0 0.75rem 0', color: '#475569', fontSize: '0.9rem', wordBreak: 'break-all' }}>
                        {u.email}
                    </p>
                    <div style={{
                        fontSize: '0.8rem',
                        color: '#64748b',
                        borderTop: '1px solid #e2e8f0',
                        paddingTop: '0.75rem',
                        width: '100%'
                    }}>
                        Age: <strong>{u.age} years</strong> &bull; Member since {formatCreatedAt(u.createdAt)}
                    </div>
                    </div>
                ))}
                </div>
            )}
            </div>
    </Wrapper>
  );
};

export default Users;
