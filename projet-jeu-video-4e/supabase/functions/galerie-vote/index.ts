// ============================================================
// Mission Labyrinthe — fonction « galerie-vote » (Supabase Edge Function)
// Enregistre une voix pour un jeu de la galerie, si :
//   - le vote est ouvert (table galerie_reglages) ;
//   - le jeu est publié ;
//   - ce navigateur n'a pas déjà voté (jeton unique tiré au hasard et gardé par le navigateur) ;
//   - moins de 30 voix ont été données depuis la même adresse IP dans la dernière heure.
// L'adresse IP n'est jamais enregistrée : seule son empreinte HMAC (secret RATE_LIMIT_SECRET) l'est.
// Déploiement : Edge Functions > Deploy a new function > nom « galerie-vote », coller ce fichier,
// puis désactiver « Verify JWT » (le vote est ouvert à tous, sans compte).
// ============================================================
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const SECRET = Deno.env.get("RATE_LIMIT_SECRET") ?? "";
const MAX_VOIX_PAR_HEURE_ET_PAR_IP = 30;
const ORIGINES_AUTORISEES = ["https://mzv2026.github.io"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function entetesCors(origine: string | null): Record<string, string> {
  const o = origine && ORIGINES_AUTORISEES.includes(origine) ? origine : ORIGINES_AUTORISEES[0];
  return {
    "Access-Control-Allow-Origin": o,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-client-info",
    "Vary": "Origin",
  };
}
function reponse(corps: unknown, statut: number, origine: string | null): Response {
  return new Response(JSON.stringify(corps), {
    status: statut,
    headers: { "Content-Type": "application/json; charset=utf-8", ...entetesCors(origine) },
  });
}
async function empreinte(ip: string): Promise<string> {
  const cle = await crypto.subtle.importKey("raw", new TextEncoder().encode(SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", cle, new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function rest(chemin: string, init: RequestInit = {}): Promise<Response> {
  return fetch(SUPABASE_URL + "/rest/v1/" + chemin, {
    ...init,
    headers: { apikey: SERVICE_KEY, Authorization: "Bearer " + SERVICE_KEY, "Content-Type": "application/json", ...(init.headers ?? {}) },
  });
}

Deno.serve(async (req) => {
  const origine = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: entetesCors(origine) });
  if (req.method !== "POST") return reponse({ erreur: "methode" }, 405, origine);
  if (!SUPABASE_URL || !SERVICE_KEY || !SECRET) return reponse({ erreur: "configuration", message: "Vote indisponible pour le moment." }, 500, origine);

  let corps: { jeu?: string; jeton?: string };
  try { corps = await req.json(); } catch { return reponse({ erreur: "requete" }, 400, origine); }
  const jeu = String(corps.jeu ?? ""), jeton = String(corps.jeton ?? "");
  if (!UUID.test(jeu) || !UUID.test(jeton)) return reponse({ erreur: "requete" }, 400, origine);

  // 1. Le vote est-il ouvert ?
  const reg = await rest("galerie_reglages?id=eq.1&select=vote_ouvert");
  const reglages = reg.ok ? await reg.json() : [];
  if (!reglages[0]?.vote_ouvert) return reponse({ erreur: "ferme", message: "Le vote n'est pas ouvert." }, 403, origine);

  // 2. Le jeu est-il publié ?
  const j = await rest("galerie_jeux?project_id=eq." + jeu + "&statut=eq.publie&select=project_id");
  const jeux = j.ok ? await j.json() : [];
  if (!jeux.length) return reponse({ erreur: "jeu", message: "Ce jeu n'est pas dans la galerie." }, 404, origine);

  // 3. Limite par adresse IP (empreinte seulement)
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("cf-connecting-ip") || req.headers.get("x-real-ip") || "inconnue";
  const ipEmpreinte = await empreinte(ip);
  const depuis = new Date(Date.now() - 3600_000).toISOString();
  const c = await rest("galerie_votes?ip_empreinte=eq." + ipEmpreinte + "&vote_le=gte." + encodeURIComponent(depuis) + "&select=id",
    { headers: { Prefer: "count=exact", Range: "0-0" } });
  const total = Number((c.headers.get("content-range") ?? "*/0").split("/")[1] ?? 0);
  if (total >= MAX_VOIX_PAR_HEURE_ET_PAR_IP) {
    return reponse({ erreur: "limite", message: "Trop de votes depuis cette connexion : réessayez dans une heure." }, 429, origine);
  }

  // 4. Une voix par navigateur : le jeton est unique dans la table
  const ins = await rest("galerie_votes", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ jeu, jeton, ip_empreinte: ipEmpreinte }) });
  if (ins.status === 409) return reponse({ erreur: "deja", message: "Vous avez déjà voté depuis ce navigateur." }, 409, origine);
  if (!ins.ok) return reponse({ erreur: "enregistrement", message: "Le vote n'a pas pu être enregistré." }, 500, origine);
  return reponse({ ok: true }, 200, origine);
});
