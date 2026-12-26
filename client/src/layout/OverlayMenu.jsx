import NavLinks from './NavLinks';
import overlayLogo from '../assets/logo/overlay-logo-menu.png';

const OverlayMenu = ({ isOpen, closeMenu }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.98)',
      zIndex: 999,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '2rem',
    }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e293b', paddingBottom: '1.25rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img src={overlayLogo} alt="Aurelia Overlay Logo" style={{ height: '42px', objectFit: 'contain' }} onError={(e) => { e.target.style.display = 'none'; }} />
            <span style={{ color: '#c5a059', fontWeight: '700', letterSpacing: '1.5px', fontSize: '1.1rem' }}>AURELIA ELECTRO</span>
          </div>
          <button onClick={closeMenu} style={{ background: 'none', border: 'none', color: '#f8fafc', fontSize: '2rem', cursor: 'pointer' }}>&times;</button>
        </div>
        <NavLinks onClickLink={closeMenu} vertical={true} />
      </div>
      <div style={{ borderTop: '1px solid #1e293b', paddingTop: '1rem', color: '#64748b', fontSize: '0.85rem' }}>
        Bespoke Electrical Engineering &amp; Laboratory Instruments &bull; Est. 1998
      </div>
    </div>
  );
};

export default OverlayMenu;
