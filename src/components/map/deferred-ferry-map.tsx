"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import type { FerryMapProps } from "./ferry-map";

/**
 * How far below the screen the map can be when it starts loading. Wide enough
 * that a normal scroll finds it ready or nearly so, and short enough that a
 * phone, where the map sits under the whole sidebar, doesn't load it at the
 * top of the page.
 */
const LOAD_MARGIN = "300px 0px";

/**
 * Holds back MapLibre, its worker, and the basemap tiles until the map is on
 * or near the screen. On desktop that is straight away. On phones it is when
 * the visitor scrolls towards it, so someone who only reads the operator list
 * never downloads the map.
 *
 * The import is handled here rather than with next/dynamic so a dropped
 * connection, likely enough on a ferry, leaves the rest of the page working
 * and offers a retry.
 */
export function DeferredFerryMap(props: FerryMapProps) {
  const placeholderRef = useRef<HTMLDivElement | null>(null);
  const [FerryMap, setFerryMap] = useState<ComponentType<FerryMapProps> | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setFailed(false);
    import("./ferry-map").then(
      (module) => setFerryMap(() => module.FerryMap),
      () => setFailed(true)
    );
  }, []);

  useEffect(() => {
    const placeholder = placeholderRef.current;
    if (placeholder === null) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        load();
      },
      { rootMargin: LOAD_MARGIN }
    );
    observer.observe(placeholder);
    return () => observer.disconnect();
  }, [load]);

  if (FerryMap !== null) return <FerryMap {...props} />;

  return (
    <div ref={placeholderRef} aria-label="Salish Sea ferry route map" role="region" className="map-placeholder">
      {failed ? (
        <div role="alert">
          <p>The map didn’t load. Check your connection and try again.</p>
          <button type="button" onClick={load}>Try again</button>
        </div>
      ) : (
        <p>Loading map…</p>
      )}
    </div>
  );
}
