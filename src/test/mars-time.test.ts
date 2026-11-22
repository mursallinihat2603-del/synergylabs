import {describe,expect,it} from 'vitest';
import {marsTimeNow,JEZERO_LNG_EAST,GALE_LNG_EAST} from '@/lib/mars-time';

// MSD 50000.0 corresponds to JD 2451549.5 + (50000-44795.9998)*1.0274912517;
// easier: pick ms so that MSD fraction is exactly 0 -> MTC 00:00:00.
const MSD_EPOCH_JD = 2405522.0028779;
const SOL_LENGTH_DAYS = 1.0274912517;
const msForMsd = (msd: number) => (MSD_EPOCH_JD + msd * SOL_LENGTH_DAYS - 2440587.5) * 86400000;

describe('marsTimeNow', () => {
  it('returns 00:00:00 MTC at an integer Mars Sol Date', () => {
    const t = marsTimeNow(msForMsd(53000));
    expect(t.sol).toBe(53000);
    expect(t.mtc).toBe('00:00:00');
  });

  it('returns 12:00:00 MTC half a sol later', () => {
    expect(marsTimeNow(msForMsd(53000.5)).mtc).toBe('12:00:00');
  });

  it('adds the longitude offset for local mean solar time', () => {
    const t = marsTimeNow(msForMsd(53000));
    // 15° east = +1 hour
    expect(t.lmst(15)).toBe('01:00:00');
  });

  it('wraps local time past midnight', () => {
    const t = marsTimeNow(msForMsd(53000.99));
    expect(t.lmst(90)).toMatch(/^0[0-5]:/); // 23:45 + 6h -> ~05:45
  });

  it('uses the documented rover longitudes', () => {
    expect(JEZERO_LNG_EAST).toBeCloseTo(77.58);
    expect(GALE_LNG_EAST).toBeCloseTo(137.44);
  });
});
