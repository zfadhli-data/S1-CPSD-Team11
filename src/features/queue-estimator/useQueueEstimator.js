// Feature: Queue Estimator · owner 2413483
import { useEffect, useState } from 'react';
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../../firebase.js';

const DEFAULT_OPEN_ORDERS = 0;
const DEFAULT_PREP_MINUTES = 4;
const FALLBACK_SPEED_PRESETS = [
  { label: 'Fast (3 min/order)', minutes: 3 },
  { label: 'Normal (4 min/order)', minutes: 4 },
  { label: 'Slow (6 min/order)', minutes: 6 },
];

export function useQueueEstimator(shopId) {
  const [openOrders, setOpenOrders] = useState(DEFAULT_OPEN_ORDERS);
  const [prepMinutes, setPrepMinutes] = useState(DEFAULT_PREP_MINUTES);
  const [speedPresets, setSpeedPresets] = useState(FALLBACK_SPEED_PRESETS);
  const [fromCache, setFromCache] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    fetch('/data/queue-estimator.json')
      .then((res) => res.json())
      .then((data) => {
        const presets = Array.isArray(data.presets)
          ? data.presets.filter(
              (preset) =>
                preset &&
                typeof preset.label === 'string' &&
                Number.isFinite(Number(preset.minutes)) &&
                Number(preset.minutes) > 0
            )
          : [];
        if (active && presets.length > 0) {
          setSpeedPresets(presets);
        }
      })
      .catch(() => {
        // Offline on the first visit: keep the fallback presets above.
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!shopId) {
      setOpenOrders(DEFAULT_OPEN_ORDERS);
      setPrepMinutes(DEFAULT_PREP_MINUTES);
      setFromCache(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    const queueRef = doc(db, 'queueStatus', shopId);
    const unsubscribe = onSnapshot(
      queueRef,
      { includeMetadataChanges: true },
      (snapshot) => {
        setFromCache(snapshot.metadata.fromCache);

        if (snapshot.exists()) {
          const data = snapshot.data();
          const parsedOrders = Number(data.openOrders);
          const parsedPrep = Number(data.prepMinutes);

          setOpenOrders(
            Number.isFinite(parsedOrders) && parsedOrders >= 0
              ? parsedOrders
              : DEFAULT_OPEN_ORDERS
          );
          setPrepMinutes(
            Number.isFinite(parsedPrep) && parsedPrep > 0
              ? parsedPrep
              : DEFAULT_PREP_MINUTES
          );
        } else {
          setOpenOrders(DEFAULT_OPEN_ORDERS);
          setPrepMinutes(DEFAULT_PREP_MINUTES);
        }
        setLoading(false);
      },
      (err) => {
        setError(err.message || 'Could not load queue status.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [shopId]);

  const updateQueueStatus = async ({
    prepMinutes: nextPrepMinutes,
    openOrders: nextOpenOrders,
    updatedBy,
  }) => {
    if (!shopId) return;

    const validPrep = Number(nextPrepMinutes);
    const validOrders = Number(nextOpenOrders);

    if (!Number.isFinite(validPrep) || validPrep <= 0) {
      throw new Error('Preparation time must be greater than 0 minutes.');
    }
    if (!Number.isFinite(validOrders) || validOrders < 0) {
      throw new Error('Open orders cannot be negative.');
    }

    const queueRef = doc(db, 'queueStatus', shopId);
    await setDoc(
      queueRef,
      {
        shopId,
        prepMinutes: validPrep,
        openOrders: Math.floor(validOrders),
        updatedAt: serverTimestamp(),
        updatedBy: updatedBy ?? null,
      },
      { merge: true }
    );
  };

  const estimatedWait = (openOrders + 1) * prepMinutes;

  return {
    openOrders,
    prepMinutes,
    speedPresets,
    fromCache,
    estimatedWait,
    loading,
    error,
    updateQueueStatus,
  };
}