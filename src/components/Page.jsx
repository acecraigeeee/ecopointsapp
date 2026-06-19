import { motion } from 'framer-motion'

function Page({ eyebrow, title, description, children, className = '' }) {
  return (
    <motion.main
      className={`page ${className}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.38, ease: 'easeOut' }}
    >
      {(eyebrow || title || description) && (
        <header className="page-hero">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          {title && <h1>{title}</h1>}
          {description && <p>{description}</p>}
        </header>
      )}
      {children}
    </motion.main>
  )
}

export default Page
