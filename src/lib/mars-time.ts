// Pure Mars time helpers. Mars Sol Date (MSD) epoch and length follow the
// standard NASA/JPL convention; MTC is the mean solar time at Mars prime
// meridian, LMST adds the local longitude offset. Not a mission-specific clock.
export type MarsTime = {
  sol: number;
  mtc: string;
  lmst: (longitudeEast: number) => string;
};

export const JEZERO_LNG_EAST = 77.58; // Perseverance landing site
export const GALE_LNG_EAST = 137.44; // Curiosity landing site

const pad = (v: number) => String(v).padStart(2, '0');

function clock(hours: number) {
  const h = ((hours % 24) + 24) % 24;
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60);
  const ss = Math.floor(((h - hh) * 60 - mm) * 60);
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}`;
}

export function marsTimeNow(ms: number): MarsTime {
  const jd = ms / 86400000 + 2440587.5;
  const msd = (jd - 2405522.0028779) / 1.0274912517;
  const mtcHours = (msd % 1) * 24;
  return {
    sol: Math.floor(msd),
    mtc: clock(mtcHours),
    lmst: (longitudeEast) => clock(mtcHours + longitudeEast / 15),
  };
}
