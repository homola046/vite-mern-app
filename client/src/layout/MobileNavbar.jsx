import { useState } from 'react';
import Hamburger from './Hamburger';
import OverlayMenu from './OverlayMenu';

const MobileNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <Hamburger isOpen={isOpen} toggle={() => setIsOpen(!isOpen)} />
      <OverlayMenu isOpen={isOpen} closeMenu={() => setIsOpen(false)} />
    </div>
  );
};

export default MobileNavbar;
