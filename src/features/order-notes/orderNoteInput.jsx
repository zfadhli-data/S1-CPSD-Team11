// Feature: order-notes · 2419593
import { useEffect, useState } from 'react'

const FALLBACK_OPTIONS = ['No bag', 'No cutlery']

function OrderNoteInput({ note = '', onChange }) {
    const [options, setOptions] = useState(FALLBACK_OPTIONS)

    useEffect(() => {
        fetch('/data/order-notes.json')
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data.presets) && data.presets.length > 0) {
                    setOptions(data.presets)
                }
            })
            .catch(() => {
                setOptions(FALLBACK_OPTIONS)
            })
    }, [])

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
                {options.map((option) => {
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