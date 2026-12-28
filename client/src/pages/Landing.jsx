import { Link } from 'react-router-dom';
import { Wrapper } from '../layout/Wrapper';

import { FiAward, FiShield, FiCpu, FiArrowRight } from 'react-icons/fi';

const Landing = () => {
  return (
    <Wrapper>
        <div>
            <section style={{
                marginBottom: '20px',
                border: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                textAlign: 'center'
            }}>
                <div style={{ marginBottom: '1.75rem' }}>
                    <h1 style={{ margin: '0 0 0.4rem 0', color: '#0f172a', fontSize: '2rem', textAlign: 'left' }}>
                        Artist Home
                    </h1>
                    <p style={{ margin: 0, color: '#64748b' }}>
                        The Distinguished World of High-End Electrical Engineering &amp; Instrumentation
                    </p>
                </div>
                <span style={{ color: '#c5a059', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.82rem', fontWeight: '700', marginBottom: '0.75rem' }}>
                    Heritage &bull; Precision &bull; Elegance
                </span>
                <p style={{ color: '#0f172a', fontSize: '15px', maxWidth: '640px', lineHeight: '1.7', marginBottom: '2.25rem', textAlign: 'left' }}>
                    We curate laboratory power supplies, precision oscilloscopes, audiophile amplifiers, and certified tools for discerning engineers and gentlemen of modern technology.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link to="/products" style={{
                    background: '#b45309',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    border: 'none',
                    padding: '15px 20px',
                    borderRadius: '4px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                }}>
                    Explore Catalog <FiArrowRight />
                </Link>
                <Link to="/register" style={{
                    background: 'transparent',
                    color: '#0f172a',
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid #475569',
                    padding: '10px 15px',
                    borderRadius: '4px',
                    fontSize: '14px',
                    textDecoration: 'none',
                    fontWeight: '500'
                }}>
                    Create Client Account
                </Link>
                </div>
            </section>

            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
                {[
                { icon: FiCpu, title: 'Certified Accuracy', desc: 'Every instrument undergoes rigorous factory calibration and quality inspection prior to dispatch.' },
                { icon: FiShield, title: '5-Year Extended Warranty', desc: 'We stand firmly behind our hardware with dedicated priority service and technical support.' },
                { icon: FiAward, title: 'Private Consultation', desc: 'Our senior specialists provide discreet, tailored advice to match your exact technical specifications.' }
                ].map((item, idx) => (
                <div key={idx} style={{ background: '#f8fafc', padding: '2rem', borderRadius: '6px', border: '1px dashed #999' }}>
                    <item.icon size={30} color="#c5a059" style={{ marginBottom: '1rem' }} />
                    <h3 style={{ margin: '0 0 0.6rem 0', fontSize: '1.2rem', color: '#0f172a' }}>{item.title}</h3>
                    <p style={{ margin: 0, color: '#475569', lineHeight: '1.6', fontSize: '0.95rem' }}>{item.desc}</p>
                </div>
                ))}
            </section>
            </div>
    </Wrapper>
  );
};

export default Landing;
