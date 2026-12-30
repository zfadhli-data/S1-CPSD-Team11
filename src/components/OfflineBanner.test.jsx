// @vitest-environment jsdom

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'

vi.mock('../hooks/useOnlineStatus.js', () => ({
  useOnlineStatus: vi.fn(),
}))

import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import OfflineBanner from './OfflineBanner.jsx'

describe('OfflineBanner', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('does not display the banner when online', () => {
    useOnlineStatus.mockReturnValue(true)

    const { container } = render(<OfflineBanner />)

    expect(container).toBeEmptyDOMElement()
  })

  it('displays the offline message when offline', () => {
    useOnlineStatus.mockReturnValue(false)

    render(<OfflineBanner />)

    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(
      screen.getByText(/you are offline/i)
    ).toBeInTheDocument()
  })
})
