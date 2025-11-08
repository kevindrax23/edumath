import React from 'react'

const BreadCrumb = ({ items = [] }) => {
  return (
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb">
        {items.map((it, idx) => (
          <li
            key={idx}
            className={`breadcrumb-item ${idx === items.length - 1 ? 'active' : ''}`}
            aria-current={idx === items.length - 1 ? 'page' : undefined}
          >
            {it}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default BreadCrumb
