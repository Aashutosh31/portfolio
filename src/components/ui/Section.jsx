export const Section = ({ id, className = "", children }) => (
  <section id={id} className={`shell band ${className}`}>
    {children}
  </section>
);
export const SectionTitle = ({ title }) => <h2>{title}</h2>;
