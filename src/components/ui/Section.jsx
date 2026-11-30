import { motion } from 'framer-motion';

const Section = ({ 
  children, 
  id, 
  className = '', 
  title, 
  subtitle,
  ...props 
}) => {
  return (
    <section
      id={id}
      className={`section-padding ${className}`}
      {...props}
    >
      <div className="container-custom">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            {title && (
              <h2 className="section-title gradient-text">{title}</h2>
            )}
            {subtitle && (
              <p className="section-subtitle mx-auto">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;
