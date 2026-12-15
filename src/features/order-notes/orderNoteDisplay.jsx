// Feature: order-notes · 2419593
function OrderNoteDisplay({ note }) {
    if (!note) return null

    return (
        <p className="order-note-badge">
            <strong>Special request:</strong> {note}
        </p>
    )
}

export default OrderNoteDisplay