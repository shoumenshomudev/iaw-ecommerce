import React from 'react'

const Container = ({children,className}) => {
  return (
    <div className={`max-w-277.5 m-auto items-center ${className}`}>{children}</div>
  )
}

export default Container