import React from 'react'

const SearchBar = ({ value, onChange, placeholder = 'Buscar cursos, temas o lecciones…' }) => {
  return (
    <div className="position-relative">
      <i className="bi bi-search search-icon"></i>
      <input
        className="form-control search-input"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}

export default SearchBar