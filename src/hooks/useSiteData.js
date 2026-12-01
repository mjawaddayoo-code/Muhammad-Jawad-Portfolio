import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../api.js';

// ALL website content (texts, menu, headings, projects, skills ...) lives in the backend (MongoDB).
// One request (/api/site) brings everything, so the page never shows half-loaded content.
//  - nothing is stored in the browser and no fallback content exists: what you see is what the backend sent
//  - when the server does not answer, it is retried automatically, then an error message is shown
const EMPTY = { settings: {}, projects: [], skills: [], services: [], journey: [], certificates: [] };
const LEGACY = { settings: '/settings', projects: '/projects', skills: '/skills', services: '/services', journey: '/journey', certificates: '/certificates' };
const MAX_TRIES = 8;

async function fetchSite() {
  try {
    const res = await api.get('/site');
    return { ...EMPTY, ...res.data };
  } catch (first) {
    // older backend without /api/site: ask the separate endpoints instead
    const out = { ...EMPTY };
    let okCount = 0;
    await Promise.all(Object.entries(LEGACY).map(async ([key, url]) => {
      try { out[key] = (await api.get(url)).data; okCount += 1; } catch { /* keep empty */ }
    }));
    if (!okCount || !out.settings || !out.settings.name) throw first;
    return out;
  }
}

export default function useSiteData() {
  const [data, setData] = useState(EMPTY);
  const [ready, setReady] = useState(false);                              // backend content has arrived
  const [failed, setFailed] = useState(false);                            // server did not answer (after retries)
  const alive = useRef(true);
  const timer = useRef();
  const tries = useRef(0);

  const load = useCallback(async () => {
    try {
      const fresh = await fetchSite();
      if (!alive.current) return;
      setData(fresh);
      setReady(true);
      setFailed(false);
    } catch {
      if (!alive.current) return;
      tries.current += 1;
      if (tries.current < MAX_TRIES) timer.current = setTimeout(load, Math.min(1500 * tries.current, 8000));
      else setFailed(true);
    }
  }, []);

  useEffect(() => {
    alive.current = true;
    load();
    return () => { alive.current = false; clearTimeout(timer.current); };
  }, [load]);

  const retry = useCallback(() => { tries.current = 0; setFailed(false); load(); }, [load]);

  return { data, ready, failed, retry };
}
