export default function Section({ id, className = "", children, ...props }) {
  return (
    <section
      id={id}
      className={`min-h-screen flex items-center justify-center px-4 py-20 ${className}`}
      {...props}
    >
      <div className="max-w-7xl mx-auto w-full">
        {children}
      </div>
    </section>
  );
}