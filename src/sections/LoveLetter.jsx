import React from 'react';
import { Heart } from 'lucide-react';
import Envelope from '../components/Envelope.jsx';

export default function LoveLetter({ letter }) {
  return (
    <section id="letter" className="section-shell">
      <div className="section-header">
        <div className="section-badge">
          <Heart size={14} fill="currentColor" /> Love Letter
        </div>
        <h2 className="section-title">A Letter Sealed With Love</h2>
        <p className="section-subtitle">
          Click the wax-sealed pink envelope to gently unfold a warm note written just for you.
        </p>
        <div className="lace-divider" aria-hidden="true">
          <span>💌</span>
        </div>
      </div>

      <Envelope letter={letter} />
    </section>
  );
}
