// Feature: order-notes · 2419593
const QUICK_OPTIONS = ['No bag', 'No cutlery']

function OrderNoteInput({ note = '', onChange }) {
    function toggleOption(option) {
        const parts = note
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)

        if (parts.includes(option)) {
            onChange(parts.filter((item) => item !== option).join(', '))
        } else {
            onChange([...parts, option].join(', '))
        }
    }

    return (
        <div className="item-note-wrapper">
            <div className="item-note-choices">
                {QUICK_OPTIONS.map((option) => {
                    const isSelected = note.includes(option)
                    return (
                        <button
                            key={option}
                            type="button"
                            className={`item-note-chip ${isSelected ? 'active' : ''}`}
                            onClick={() => toggleOption(option)}
                        >
                            {isSelected ? `✓ ${option}` : `+ ${option}`}
                        </button>
                    )
                })}
            </div>

            <input
                type="text"
                className="item-special-request"
                maxLength={120}
                value={note}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Special request (optional)"
            />
        </div>
    )
}

export default OrderNoteInput