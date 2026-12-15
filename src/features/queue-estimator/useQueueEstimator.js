// Feature: Queue Estimator | Owner: 2413483
// Subscribes to live queue data (prepMinutes + openOrders) and shop ownerUid.
// Feature: Queue Estimator · owner 2413483
import { useEffect, useState } from 'react';
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../../firebase.js';

const DEFAULT_OPEN_ORDERS = 0;
const DEFAULT_PREP_MINUTES = 4;

export function useQueueEstimator(shopId) {
  const [openOrders, setOpenOrders] = useState(DEFAULT_OPEN_ORDERS);
  const [prepMinutes, setPrepMinutes] = useState(DEFAULT_PREP_MINUTES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!shopId) {
      setOpenOrders(DEFAULT_OPEN_ORDERS);
      setPrepMinutes(DEFAULT_PREP_MINUTES);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    const queueRef = doc(db, 'queueStatus', shopId);
    const unsubscribe = onSnapshot(
      queueRef,
      (snapshot) => {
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
    estimatedWait,
    loading,
    error,
    updateQueueStatus,
  };
}