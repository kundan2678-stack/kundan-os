import { useEffect, useState } from 'react';

interface BatteryManagerLike extends EventTarget {
  level: number;
  charging: boolean;
}

interface NavigatorWithBattery extends Navigator {
  getBattery?: () => Promise<BatteryManagerLike>;
}

export interface BatteryStatus {
  level: number;
  charging: boolean;
}

export function useBattery(): BatteryStatus {
  const [status, setStatus] = useState<BatteryStatus>({
    level: 85,
    charging: false,
  });

  useEffect(() => {
    let batteryRef: BatteryManagerLike | null = null;
    let mounted = true;

    const nav = navigator as NavigatorWithBattery;
    if (typeof nav.getBattery !== 'function') {
      return;
    }

    const sync = () => {
      if (!mounted || !batteryRef) return;
      setStatus({
        level: Math.round(batteryRef.level * 100),
        charging: batteryRef.charging,
      });
    };

    nav
      .getBattery()
      .then((bat) => {
        if (!mounted) return;
        batteryRef = bat;
        sync();
        bat.addEventListener('levelchange', sync);
        bat.addEventListener('chargingchange', sync);
      })
      .catch(() => {
        // Keep graceful 85% fallback
      });

    return () => {
      mounted = false;
      if (batteryRef) {
        batteryRef.removeEventListener('levelchange', sync);
        batteryRef.removeEventListener('chargingchange', sync);
      }
    };
  }, []);

  return status;
}
