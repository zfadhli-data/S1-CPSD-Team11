// Feature: Queue Estimator | Owner: 2413483
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase.js';
import { useAuth } from '../../hooks/useAuth.js';
import { useOnlineStatus } from '../../hooks/useOnlineStatus.js';
import { useQueueEstimator } from './useQueueEstimator.js';

export function QueueEstimator({ shopId }) {
  const { user } = useAuth();
  const online = useOnlineStatus();
  const queueState = useQueueEstimator(shopId);
  const speedPresets = queueState.speedPresets ?? [];
  const fromCache = Boolean(queueState.fromCache);

  const [isOwner, setIsOwner] = useState(false);
  const [ordersInput, setOrdersInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkOwnership() {
      if (!shopId || !user?.uid) {
        if (active) setIsOwner(false);
        return;
      }
      try {
        const vendorSnap = await getDoc(doc(db, 'vendors', shopId));
        if (active) {
          setIsOwner(
            vendorSnap.exists() && vendorSnap.data().ownerUid === user.uid
          );
        }
      } catch {
        if (active) setIsOwner(false);
      }
    }

    checkOwnership();
    return () => {
      active = false;
    };
  }, [shopId, user?.uid]);

  if (queueState.loading) {
    return (
      <section className="card" style={{ margin: '1rem 0' }} aria-live="polite">
        <p className="muted">Loading queue estimate...</p>
      </section>
    );
  }

  if (queueState.error) {
    return (
      <section className="card" style={{ margin: '1rem 0' }} aria-live="polite">
        <p className="muted">Queue estimate unavailable: {queueState.error}</p>
      </section>
    );
  }

  const rawOpenOrders =
    queueState.openOrders ?? queueState.queue?.openOrders;
  const rawPrepMinutes =
    queueState.prepMinutes ?? queueState.queue?.prepMinutes;
  const rawEstimatedWait =
    queueState.estimatedWait ?? queueState.waitMinutes;

  const safeOpenOrders =
    Number.isFinite(Number(rawOpenOrders)) && Number(rawOpenOrders) >= 0
      ? Number(rawOpenOrders)
      : 0;
  const safePrepMinutes =
    Number.isFinite(Number(rawPrepMinutes)) && Number(rawPrepMinutes) > 0
      ? Number(rawPrepMinutes)
      : 4;
  const safeWait = Number.isFinite(Number(rawEstimatedWait))
    ? Number(rawEstimatedWait)
    : (safeOpenOrders + 1) * safePrepMinutes;

  const saveQueue =
    queueState.updateQueueStatus ||
    queueState.updateQueue ||
    queueState.saveQueueStatus;

  const handlePresetClick = async (minutes) => {
    if (!saveQueue || !online) return;
    setSaving(true);
    setMessage('');
    setIsError(false);
    try {
      await saveQueue({
        prepMinutes: minutes,
        openOrders: safeOpenOrders,
        updatedBy: user?.uid ?? null,
      });
      setMessage('Queue speed updated!');
    } catch (err) {
      setIsError(true);
      setMessage(err.message || 'Failed to update queue speed.');
    } finally {
      setSaving(false);
    }
  };

  const handleOrdersSubmit = async (e) => {
    e.preventDefault();
    if (!saveQueue || !online) return;
    const parsed = Number(ordersInput);
    if (!Number.isFinite(parsed) || parsed < 0) return;

    setSaving(true);
    setMessage('');
    setIsError(false);
    try {
      await saveQueue({
        prepMinutes: safePrepMinutes,
        openOrders: Math.floor(parsed),
        updatedBy: user?.uid ?? null,
      });
      setOrdersInput('');
      setMessage('Queue estimate updated!');
    } catch (err) {
      setIsError(true);
      setMessage(err.message || 'Failed to update open orders.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      className="card"
      style={{ margin: '1rem 0' }}
      aria-label="Queue wait time estimator"
    >
      <h3>
        Estimated wait: about {safeWait} {safeWait === 1 ? 'minute' : 'minutes'}
      </h3>
      <p className="muted">
        {safeOpenOrders} {safeOpenOrders === 1 ? 'open order' : 'open orders'} ·{' '}
        {safePrepMinutes} min per order
      </p>

      {fromCache && (
        <p className="cache-note">Saved copy from your last visit.</p>
      )}

      {isOwner && (
        <div style={{ marginTop: '0.75rem' }}>
          {!online && (
            <p className="muted">
              Updating the queue needs a connection. Presets and open orders
              can be changed again when you are back online.
            </p>
          )}
          <div
            className="history-list"
            role="group"
            aria-label="Preparation speed"
          >
            {speedPresets.map((preset) => {
              const isActive = safePrepMinutes === preset.minutes;
              return (
                <button
                  key={preset.minutes}
                  type="button"
                  disabled={saving || !online}
                  onClick={() => handlePresetClick(preset.minutes)}
                  className="history-chip"
                  style={
                    isActive
                      ? {
                          background: 'var(--green)',
                          borderColor: 'var(--green)',
                          color: '#fff',
                          fontWeight: 600,
                        }
                      : undefined
                  }
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <form
            className="search-form"
            onSubmit={handleOrdersSubmit}
            style={{ margin: '0.75rem 0 0' }}
          >
            <input
              type="number"
              min="0"
              step="1"
              placeholder={`Open orders (${safeOpenOrders})`}
              value={ordersInput}
              onChange={(e) => setOrdersInput(e.target.value)}
              aria-label="Open orders count"
              disabled={!online}
            />
            <button
              type="submit"
              className="search-button"
              disabled={saving || ordersInput === '' || !online}
            >
              Update open orders
            </button>
          </form>

          {message && (
            <p
              className={isError ? 'field-error' : 'muted'}
              style={
                isError
                  ? { marginTop: '0.5rem' }
                  : {
                      color: 'var(--green)',
                      fontWeight: 600,
                      marginTop: '0.5rem',
                    }
              }
            >
              {message}
            </p>
          )}
        </div>
      )}
    </section>
  );
}