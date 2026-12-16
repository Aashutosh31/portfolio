export const Section = ({ id, className = "", children }) => (
  <section id={id} tabIndex={id ? -1 : undefined} className={`shell band ${className}`}>
    {children}
  </section>
);
export const SectionTitle = ({ title }) => <h2>{title}</h2>;
