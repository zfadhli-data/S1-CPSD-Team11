// Author: 2412181 | Feature: Category Filter

function CategoryFilter({ categories = [], selectedCategory, onSelectCategory }) {
  if (categories.length <= 1) {
    return null
  }

  return (
    <div
      className="category-filter"
      role="group"
      aria-label="Filter menu by category"
      style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}
    >
      {categories.map((category) => {
        const isActive = category === selectedCategory

        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            aria-pressed={isActive}
            style={{
              padding: '6px 14px',
              borderRadius: '999px',
              border: '1px solid currentColor',
              cursor: 'pointer',
              fontWeight: isActive ? '700' : '400',
              opacity: isActive ? 1 : 0.75,
            }}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryFilter