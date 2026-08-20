// ============================================================
// Cliente Supabase compartido — Nissan Academy
// ============================================================
const SUPABASE_URL = "https://pqddaamzjseqrznolhtr.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_dKY2SqhT_ZLTVmrhsxgjrA_rLmjTYk3";

window.supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ------------------------------------------------------------
// Guard de sesión: redirige a login si no hay usuario
// Devuelve { user, profile }
// ------------------------------------------------------------
async function requireSession({ adminOnly = false } = {}) {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    window.location.href = "login.html";
    return null;
  }
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single();

  if (error || !profile) {
    window.location.href = "login.html";
    return null;
  }
  if (adminOnly && profile.role !== "admin") {
    window.location.href = "index.html";
    return null;
  }
  return { user: session.user, profile };
}

async function signOut() {
  await supabase.auth.signOut();
  window.location.href = "login.html";
}

function initials(name) {
  if (!name) return "?";
  return name.trim().split(/\s+/).slice(0, 2).map(w => w[0].toUpperCase()).join("");
}
