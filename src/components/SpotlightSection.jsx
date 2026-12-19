import { useRef } from 'react';

export default function SpotlightSection({ label, background = false, children, className, ...props }) {
  const revealRef = useRef(null);

  function revealText(event) {
    const reveal = revealRef.current;
    const bounds = reveal.getBoundingClientRect();
    reveal.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
    reveal.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
    reveal.style.setProperty('--spotlight-opacity', '1');
  }

  function hideText() {
    revealRef.current.style.removeProperty('--spotlight-opacity');
  }

  const spotlightEvents = {
    onPointerMove: revealText,
    onPointerDown: revealText,
    onPointerLeave: hideText,
    onPointerCancel: hideText,
    onPointerUp: (event) => {
      if (event.pointerType === 'touch') hideText();
    },
  };

  return (
    <section
      {...props}
      {...(background ? spotlightEvents : {})}
      className={`spotlight-section ${className}`}
    >
      <div
        className="spotlight-text"
        aria-hidden="true"
        {...(background ? {} : spotlightEvents)}
      >
        <span>{label}</span>
        <span ref={revealRef} className="spotlight-text-fill">{label}</span>
      </div>
      {children}
    </section>
  );
}
