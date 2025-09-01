import React from 'react'

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const variants = {
    default: 'glass-card',
    highlighted: 'glass-card ring-2 ring-purple-400'
  }
  
  const classes = `rounded-lg ${variants[variant]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card