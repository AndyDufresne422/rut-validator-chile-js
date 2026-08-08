// Chilean RUT validation (modulo 11).
export function rutCheckDigit(body) {
  let total = 0;
  let weight = 2;
  for (const ch of body.split("").reverse()) {
    total += Number(ch) * weight;
    weight = weight === 7 ? 2 : weight + 1;
  }
  const r = 11 - (total % 11);
  return r === 11 ? "0" : r === 10 ? "K" : String(r);
}

function group(body) {
  let out = "";
  while (body.length > 3) {
    out = "." + body.slice(-3) + out;
    body = body.slice(0, -3);
  }
  return body + out;
}

export function validateRut(value) {
  const s = value.replace(/[.\-\s]/g, "").toUpperCase();
  if (s.length < 2 || !/^\d{1,8}[0-9K]$/.test(s)) return { valid: false, reason: "expected 1-8 digits followed by a check digit" };
  const body = s.slice(0, -1);
  const dv = s.slice(-1);
  const expected = rutCheckDigit(body);
  if (dv !== expected) return { valid: false, reason: "check digit does not match", expected_check: expected };
  return { valid: true, reason: null, formatted: group(body) + "-" + dv, body: Number(body) };
}
