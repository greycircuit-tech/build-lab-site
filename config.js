/**
 * GREYCIRCUIT TECHNOLOGIES — Build Lab Public Client Configuration
 * Safe public configuration for client-side PostgREST queries on labs.greycircuit.tech.
 * Strictly contains ONLY the public anonymous key.
 * Service-role keys and administrative credentials MUST NEVER be placed here.
 */
const isLocal = typeof window !== 'undefined' && (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost');

window.__GCT_CONFIG__ = Object.freeze({
  supabaseUrl: isLocal ? 'http://127.0.0.1:45321' : 'https://jvmtfevejndvozliqbze.supabase.co',
  anonKey: isLocal ? 'sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH' : 'sb_publishable_xdj1oYY96vz9Oqob-cH9aw_r4as_4Xh'
});
