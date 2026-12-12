export function SelectionList({ items, selected, search, toggle, variant = 'selection' }) {
  return items
    .filter((item) => item.label.toLowerCase().includes(search.toLowerCase()))
    .map((item) => (
      <label className={variant + '-item'} key={item.key}>
        <input
          type="checkbox"
          checked={selected.includes(item.key)}
          onChange={() => toggle(item.key)}
        />
        <div className={variant + '-info'}>
          <span className={variant === 'service' ? 'service-name' : 'selection-title'}>
            {item.label}
          </span>
          <span className={variant + '-details'}>
            {item.category && item.category + ' • '}₱{item.price} • {item.duration} mins
          </span>
        </div>
      </label>
    ))
}
