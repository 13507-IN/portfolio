/** Shared section wrapper. `ridge` draws a hill line rising out of the section above. */
export default function SpotlightSection({ ridge = false, children, className = '', ...props }) {
  return (
    <section {...props} className={`land-section ${className}`}>
      {ridge && (
        <svg className="ridge" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 90V58C150 20 270 22 410 48S690 84 850 50s250-46 380-22 170 26 210 14V90Z" />
        </svg>
      )}
      {children}
    </section>
  );
}
