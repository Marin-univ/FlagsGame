"use client";

import { useEffect, useRef, useState } from "react";
import { geoArea, geoCentroid, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import fond from "world-atlas/countries-110m.json";
import details from "world-atlas/countries-50m.json";

const lire = (atlas: any) =>
  (feature(atlas, atlas.objects.countries) as any).features.map((f: any) =>
    f.properties.name === "Kosovo" ? { ...f, id: "383" } : f,
  );
const FOND = lire(fond); // peu détaillé : rapide à redessiner
const DETAILS = lire(details); // sert seulement pour le pays surligné

// Centre du plus grand morceau (sinon la France est tirée vers la Guyane)
function centre(pays: any): [number, number] {
  if (pays.geometry.type !== "MultiPolygon") return geoCentroid(pays);
  const morceaux = pays.geometry.coordinates.map((coordinates: any) => ({
    type: "Polygon" as const,
    coordinates,
  }));
  return geoCentroid(morceaux.reduce((a: any, b: any) => (geoArea(b) > geoArea(a) ? b : a)));
}

const limiter = (z: number) => Math.max(1, Math.min(8, z));

// id = code numérique ISO (Japon : 392)
export default function Globe({
  id,
  onChoisir,
}: {
  id: number;
  onChoisir?: (id: number) => void;
}) {
  // Pays visé au moment de l'appui, pour distinguer un clic d'un glissement
  const appui = useRef<{ pays: number; x: number; y: number } | null>(null);
  const [glisse, setGlisse] = useState({ id, x: 0, y: 0 });
  const { x, y } = glisse.id === id ? glisse : { x: 0, y: 0 };

  const [zoom, setZoom] = useState(1);
  const svg = useRef<SVGSVGElement>(null);
  const doigts = useRef(new Map<number, { x: number; y: number }>());

  // Écouteur manuel : empêche la page de défiler quand on zoome à la molette
  useEffect(() => {
    const element = svg.current;
    if (!element) return;
    const molette = (e: WheelEvent) => {
      e.preventDefault();
      setZoom((z) => limiter(z * Math.exp(-e.deltaY * 0.0015)));
    };
    element.addEventListener("wheel", molette, { passive: false });
    return () => element.removeEventListener("wheel", molette);
  }, []);

  function deplacer(e: React.PointerEvent) {
    const avant = doigts.current.get(e.pointerId);
    if (!avant) return;
    const apres = { x: e.clientX, y: e.clientY };
    const autre = [...doigts.current].find(([cle]) => cle !== e.pointerId)?.[1];
    doigts.current.set(e.pointerId, apres);

    if (autre) {
      // Deux doigts : pincement
      const ancien = Math.hypot(avant.x - autre.x, avant.y - autre.y);
      const nouveau = Math.hypot(apres.x - autre.x, apres.y - autre.y);
      if (ancien > 0) setZoom((z) => limiter((z * nouveau) / ancien));
      return;
    }

    // Un doigt ou la souris : rotation, plus lente quand on est zoomé
    const vitesse = 0.4 / zoom;
    setGlisse({ id, x: x + (apres.x - avant.x) * vitesse, y: y - (apres.y - avant.y) * vitesse });
  }

  const lacher = (e: React.PointerEvent) => doigts.current.delete(e.pointerId);

  const cible = DETAILS.find((f: any) => Number(f.id) === id);
  const [lng, lat] = cible ? centre(cible) : [0, 20];
  const projection = geoOrthographic()
    .scale(196 * zoom)
    .translate([200, 200])
    .rotate([-lng + x, Math.max(-90, Math.min(90, -lat + y))]);
  const chemin = geoPath(projection);
  const point = cible ? chemin({ type: "Point", coordinates: [lng, lat] }) : null;

  return (
    <svg
      ref={svg}
      viewBox="0 0 400 400"
      style={{ width: "100%", maxWidth: 400, touchAction: "none", cursor: "grab" }}
      role="img"
      aria-label="Globe avec le pays surligné"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        const pays = Number((e.target as Element).getAttribute("data-id"));
        // Avec un deuxième doigt, c'est un zoom et non un clic
        appui.current = doigts.current.size === 0 ? { pays, x: e.clientX, y: e.clientY } : null;
        doigts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }}
      onPointerMove={deplacer}
      onPointerUp={(e) => {
        lacher(e);
        const depart = appui.current;
        appui.current = null;
        if (depart?.pays && Math.hypot(e.clientX - depart.x, e.clientY - depart.y) < 6) {
          onChoisir?.(depart.pays);
        }
      }}
      onPointerCancel={lacher}
    >
      <path d={chemin({ type: "Sphere" }) ?? ""} fill="#1e4e79" />
      {(zoom > 2.5 ? DETAILS : FOND).map((f: any, i: number) => (
        <path key={i} data-id={f.id} d={chemin(f) ?? ""} fill="#c3c9c5" stroke="#fff" strokeWidth={0.5} />
      ))}
      {cible && <path data-id={id} d={chemin(cible) ?? ""} fill="#f28c28" />}
      {/* Repère pour les petits pays */}
      {point && <path d={point} fill="none" stroke="#f28c28" strokeWidth={3} />}
    </svg>
  );
}