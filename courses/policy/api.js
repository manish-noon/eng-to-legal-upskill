// All learning records live in this browser. Public exhibits and the public marking
// key can be served by any static server.
const LS = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key,value) { localStorage.setItem(key,JSON.stringify(value)); }
};
function savedText(key) {
  const saved=LS.get('policy_saved',{});
  return saved[key] || '';
}
function keepText(key,value) {
  const saved=LS.get('policy_saved',{}); saved[key]=value; LS.set('policy_saved',saved);
}
