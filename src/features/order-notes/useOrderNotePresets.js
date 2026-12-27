// Feature: Order Notes 2419593
import { useEffect, useState } from 'react'

export function useOrderNotePresets() {
    const [presets, setPresets] = useState([])

    useEffect(() => {
        fetch('/data/order-notes.json')
            .then((res) => res.json())
            .then((data) => setPresets(data.presets ?? []))
            .catch(() => setPresets([]))
    }, [])

    return presets
}