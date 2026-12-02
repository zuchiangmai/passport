import { LANGUAGES, renderFooter, renderHeader, VERSION } from "@4seas/site-chrome";
import { escapeHtml, scriptJson } from "./html.ts";
import { isHttpUrl } from "./policy/clients.ts";
import type { Language } from "./locale.ts";
import { pageCopy } from "./page-copy.ts";
import { quizCopy } from "./quiz/copy.ts";

const assetBase = "/passport/site-chrome";

type PageLocation = {
  language: Language;
  prefix: string;
  route: string;
  search: string;
};

function page(location: PageLocation, title: string, query: string, content: string, script: string, attrs = "", subtitle = "", style = "", productName = "Passport") {
  const nonce = crypto.randomUUID();
  const { language, prefix, route, search } = location;
  const languages = LANGUAGES.map(({ code, label }) => ({
    code, label, href: `${prefix}/${code}/${route}${search}`,
  }));
  return new Response(`<!doctype html>
<html lang="${language === "zh" ? "zh-CN" : language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)} · ${escapeHtml(productName)}</title>
<link rel="stylesheet" href="${assetBase}/style.css?v=${VERSION}">
<style nonce="${nonce}">
  :root{color-scheme:light;--bg:#f8f9fa;--fg:#212529;--muted:#6c757d;--line:#dee2e6;--card:#fff}
  body{margin:0;background:var(--bg);color:var(--fg);min-height:100vh;display:flex;flex-direction:column;
    font:15px/1.7 ui-sans-serif,system-ui,-apple-system,"Noto Sans SC","Noto Sans Thai",sans-serif}
  .passport-card{box-sizing:border-box;width:min(840px,calc(100% - 32px));margin:24px auto;padding:28px 18px;background:var(--card);
    border:1px solid var(--line);border-radius:20px;box-shadow:0 4px 24px rgba(0,0,0,.04)}
  .passport-content{width:100%;max-width:540px;margin-inline:auto}
  .intro{text-align:center;margin-bottom:18px}
  .passport-brand{display:inline-flex;align-items:center;gap:9px;margin:0;font-size:14px;font-weight:600;letter-spacing:.03em;color:#005040}
  .passport-brand img{width:24px;height:24px;border-radius:6px}
  h1{font-size:24px;font-weight:700;margin:8px 0}
  .sub{margin:0;font-size:14px;color:var(--muted);line-height:1.5}
  .passport-card :is(input,button){box-sizing:border-box;font:inherit}
  input{width:100%;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--bg);font-size:15px}
  input::placeholder{color:var(--muted)}
  .passport-card button{display:flex;align-items:center;justify-content:center;width:100%;min-height:45px;padding:10px 20px;
    border-radius:24px;border:1px solid #004a33;background:#004a33;color:#fffefa;font-size:15px;font-weight:500;cursor:pointer}
  .passport-card button.secondary{background:var(--bg);color:var(--fg);border-color:var(--line);font-size:14px;font-weight:500}
  .passport-card button:disabled{opacity:.5;cursor:wait}
  .actions{display:grid;gap:8px;margin-bottom:16px}
  .actions button{gap:12px}
  .mark{width:18px;height:18px;flex:none}
  .or{display:flex;align-items:center;gap:12px;margin:0 0 12px;color:var(--muted);font-size:12px}
  .or::before,.or::after{content:"";flex:1;height:1px;background:var(--line)}
  [hidden]{display:none!important}
  .email-step{display:grid;gap:10px}
  .sent-to{margin:0 0 4px;font-size:14px;color:var(--muted);line-height:1.5;text-align:center;overflow-wrap:anywhere}
  .sent-to strong{color:var(--fg);font-weight:600}
  .passport-card input.otp{text-align:center;font-size:22px;letter-spacing:.35em;font-variant-numeric:tabular-nums}
  .passport-card button.link{display:inline;width:auto;min-height:0;padding:0;border:0;background:none;
    color:#005040;font-size:14px;font-weight:600;text-decoration:underline;text-underline-offset:3px}
  .passport-card button.link:disabled{color:var(--muted);text-decoration:none;opacity:1;cursor:default}
  .center{text-align:center}
  .offer{text-align:center}
  .offer .badge{display:grid;place-items:center;width:60px;height:60px;margin:4px auto 10px;border-radius:18px;background:#dff5ea;color:#005040}
  .offer .badge .mark{width:32px;height:32px}
  .offer h2{font-size:20px;margin:8px 0 6px}
  .offer p{margin:0 0 18px;color:var(--muted);font-size:14px;line-height:1.55}
  .note{margin:0 0 16px;color:var(--muted);font-size:14px;line-height:1.55}
  .passkey-list{list-style:none;margin:0 0 16px;padding:0;border:1px solid var(--line);border-radius:12px}
  .passkey-list:empty{display:none}
  .passkey-list li{display:flex;align-items:center;gap:12px;padding:12px 14px}
  .passkey-list li + li{border-top:1px solid var(--line)}
  .passkey-list .info{flex:1;min-width:0;line-height:1.4}
  .passkey-list .info span{display:block;color:var(--muted);font-size:13px}
  .passport-card .passkey-list button{width:auto;min-height:36px;padding:6px 14px;font-size:13px}
  .back{display:block;margin-top:16px;text-align:center;font-size:14px;color:#005040}
  dd{margin:0 0 .7rem;overflow-wrap:anywhere}
  #status{margin:0}${style}
  #status:not(:empty){margin-top:12px;padding:8px 12px;border-radius:8px;font-weight:600;color:#087443;background:#e8f7ee}
  #status[data-kind="error"]:not(:empty){color:#a32222;background:#fceaea}
  @media (min-width:700px){
    .passport-card{display:grid;align-content:center;min-height:600px;margin:clamp(56px,9vh,88px) auto;padding:52px 64px}
    .passport-card .intro{margin-bottom:30px}
    .passport-card h1{font-size:42px;line-height:1.15;margin:12px 0}
    .passport-card .sub{font-size:17px}
    .passport-card .actions{gap:12px;margin-bottom:22px}
    .passport-card .or{margin-bottom:16px}
    .passport-card button,.passport-card .email-step input{min-height:50px}
    .passport-card button.link{min-height:0}
  }
</style>
</head>
<body>
${renderHeader({ assetBase, locale: language, languages })}
<main class="passport-card" data-oauth-query="${escapeHtml(query)}" ${attrs}>
<div class="passport-content">
<div class="intro">
<p class="passport-brand"><img src="/passport/brand-mark.jpg" width="24" height="24" alt="">${escapeHtml(productName)}</p>
<h1>${escapeHtml(title)}</h1>
${subtitle ? `<p class="sub">${escapeHtml(subtitle)}</p>` : ""}
</div>
${content}
<p id="status" role="status"></p>
</div>
</main>
${renderFooter({ assetBase, locale: language })}
<script type="module" nonce="${nonce}" src="${assetBase}/chrome.js?v=${VERSION}"></script>
<script nonce="${nonce}">
const status = document.querySelector("#status");
const oauthQuery = document.querySelector(".passport-card").dataset.oauthQuery;
const prefix = ${JSON.stringify(prefix)};
const language = ${JSON.stringify(language)};
const copy = ${JSON.stringify(pageCopy[language])};
class FeedbackError extends Error {
  constructor(message, status = 0, code = "") {
    super(message);
    this.status = status;
    this.code = code;
  }
}
function showStatus(message, kind = "success") {
  status.dataset.kind = kind;
  status.textContent = message;
}
async function api(path, body) {
  const options = { headers: { Accept: "application/json", "X-Passport-Language": language } };
  if (body !== undefined) {
    options.method = "POST";
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  const response = await fetch(prefix + "/api/auth" + path, options);
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    const code = typeof payload?.code === "string" ? payload.code : "";
    throw new FeedbackError(response.status === 429 ? copy.rateLimited : copy.failed, response.status, code);
  }
  return response.json();
}
async function act(button, action) {
  button.disabled = true;
  showStatus("");
  try { await action(); }
  catch (error) { showStatus(error instanceof FeedbackError ? error.message : copy.failed, "error"); }
  finally { button.disabled = false; }
}
// A native app's callback (e.g. dev.pilothouse.passport:/callback) is allowed only when it is
// exactly the redirect_uri of this signed authorization, which Better Auth matched to the client.
function nativeCallback(url) {
  const expected = oauthQuery ? new URLSearchParams(oauthQuery).get("redirect_uri") : "";
  if (!expected || /^(javascript|data|vbscript|blob|file):$/i.test(url.protocol)) return false;
  return url.href.split(/[?#]/)[0] === expected;
}
function followRedirect(target) {
  if (typeof target !== "string" || !target) return false;
  const url = new URL(target, window.location.origin);
  if (url.protocol !== "https:" && url.protocol !== "http:" && !nativeCallback(url)) throw new FeedbackError(copy.badRedirect);
  window.location.assign(url);
  return true;
}
function finish(result, fallback) {
  if (result.redirect !== true || !followRedirect(result.url)) showStatus(fallback);
}
${script}
</script>
</body>
</html>`, {
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Content-Language": language,
      "Vary": "Accept-Language",
      "Cache-Control": "no-store",
      "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'self' 'nonce-${nonce}'; img-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'`,
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

/** PASSPORT_AFTER_LOGIN_URL if it is an https (or loopback) URL, otherwise "". */
export function afterLoginTarget(configured?: string) {
  const value = configured?.trim() ?? "";
  return value && isHttpUrl(value) ? value : "";
}

const passkeyMark = `<svg class="mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="16.5" r="5"/><path d="M11 13 21 3M17.5 6.5l3 3M14.5 9.5l2.5 2.5"/></svg>`;

/** Shown once a user is signed in by another method and has no passkey yet. */
function passkeyOffer(copy: (typeof pageCopy)[Language], hidden: boolean) {
  return `
<section id="passkey-offer" class="offer"${hidden ? " hidden" : ""}>
  <div class="badge">${passkeyMark}</div>
  <h2>${copy.offerTitle}</h2>
  <p>${copy.offerBody}</p>
  <div class="actions">
    <button id="offer-create" type="button">${copy.offerCreate}</button>
    <button id="offer-later" type="button" class="secondary">${copy.offerLater}</button>
  </div>
</section>`;
}

// Registration needs a signed-in session (the passkey plugin's default), so a
// passkey is always added to an account created by email, Google or GitHub.
const passkeyScript = `
const remindDays = 30;
function passkeySupported() {
  return Boolean(window.PublicKeyCredential?.parseCreationOptionsFromJSON);
}
function passkeyName() {
  const ua = navigator.userAgent;
  const device = ua.includes("iPhone") ? "iPhone" : ua.includes("iPad") ? "iPad" : ua.includes("Android") ? "Android"
    : ua.includes("Macintosh") ? (navigator.maxTouchPoints > 1 ? "iPad" : "Mac") : ua.includes("Windows") ? "Windows"
    : ua.includes("CrOS") ? "Chromebook" : ua.includes("Linux") ? "Linux" : "";
  const browser = ua.includes("Edg") ? "Edge" : ua.includes("Firefox") || ua.includes("FxiOS") ? "Firefox"
    : ua.includes("Chrome") || ua.includes("CriOS") ? "Chrome" : ua.includes("Safari") ? "Safari" : "";
  return [device, browser].filter(Boolean).join(" · ") || copy.passkeyDefaultName;
}
async function createPasskey() {
  if (!passkeySupported()) throw new FeedbackError(copy.passkeyCreateUnsupported);
  const options = await api("/passkey/generate-register-options");
  let credential = null;
  try {
    credential = await navigator.credentials.create({ publicKey: PublicKeyCredential.parseCreationOptionsFromJSON(options) });
  } catch (error) {
    if (error?.name === "InvalidStateError") throw new FeedbackError(copy.passkeyExists);
    if (error?.name === "NotAllowedError" || error?.name === "AbortError") throw new FeedbackError(copy.passkeyNotCreated);
    throw error;
  }
  if (!credential) throw new FeedbackError(copy.passkeyNotCreated);
  await api("/passkey/verify-registration", { response: credential.toJSON(), name: passkeyName() });
}
function remindAfter(userId) {
  try { return Number(localStorage.getItem("passport.passkeyLater." + userId)) || 0; } catch { return 0; }
}
function remindLater(userId) {
  try { localStorage.setItem("passport.passkeyLater." + userId, String(Date.now() + remindDays * 86400000)); } catch {}
}
let offerUser = "";
let offerDone = async () => {};
function showPasskeyOffer(userId, done) {
  offerUser = userId;
  offerDone = done;
  showStatus("");
  document.querySelector("#sign-in-methods")?.setAttribute("hidden", "");
  document.querySelector("#passkey-offer").hidden = false;
  document.querySelector("#offer-create").focus();
}
const offerCreate = document.querySelector("#offer-create");
const offerLater = document.querySelector("#offer-later");
offerCreate?.addEventListener("click", () => act(offerCreate, async () => {
  await createPasskey();
  showStatus(copy.passkeySaved);
  await offerDone();
}));
offerLater?.addEventListener("click", () => act(offerLater, async () => {
  remindLater(offerUser);
  await offerDone();
}));`;

export function signInPage(
  location: PageLocation,
  query: string,
  legacy: { clientId: string; redirectUri: string; state: string },
  brand: { name?: string; afterLoginUrl?: string } = {},
  next = "",
) {
  const copy = pageCopy[location.language];
  // Only an https (or loopback) URL is used; anything else falls back to the signed-in page.
  const afterLogin = afterLoginTarget(brand.afterLoginUrl);
  const attrs = `data-client-id="${escapeHtml(legacy.clientId)}" data-redirect-uri="${escapeHtml(legacy.redirectUri)}" data-state="${escapeHtml(legacy.state)}" data-next="${escapeHtml(next)}"`;
  return page(location, copy.signIn, query, `
<div id="sign-in-methods">
<div id="other-methods">
<div class="actions">
  <button class="secondary" data-provider="google"><svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>${copy.google}</button>
  <button class="secondary" data-provider="github"><svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>${copy.github}</button>
  <button id="passkey" class="secondary">${passkeyMark}${copy.passkey}</button>
</div>
<p class="or">${copy.or}</p>
</div>
<form id="request-code" class="email-step">
  <input id="email" type="email" autocomplete="username webauthn" aria-label="${copy.email}" placeholder="${copy.email}" required>
  <button type="submit">${copy.send}</button>
</form>
<form id="verify-code" class="email-step" hidden>
  <p class="sent-to">${copy.sentTo} <strong id="sent-to"></strong> · <button id="change-email" type="button" class="link">${copy.changeEmail}</button></p>
  <input id="code" class="otp" inputmode="numeric" autocomplete="one-time-code" aria-label="${copy.code}" placeholder="000000" pattern="[0-9]{6}" maxlength="6" required>
  <button id="verify" type="submit">${copy.confirm}</button>
  <p class="center"><button id="resend" type="button" class="link">${copy.resend}</button></p>
</form>
</div>
${passkeyOffer(copy, true)}`, `
const mainEl = document.querySelector(".passport-card");
const legacy = {
  clientId: mainEl.dataset.clientId || "",
  redirectUri: mainEl.dataset.redirectUri || "",
  state: mainEl.dataset.state || "",
};
const hasLegacyRequest = !oauthQuery && Boolean(legacy.clientId && legacy.redirectUri && legacy.state);
const afterLoginUrl = ${scriptJson(afterLogin)};
// Where a plain sign-in lands: the page that sent the user here, or the configured URL.
const landingURL = mainEl.dataset.next || afterLoginUrl;
${passkeyScript}
async function continueLegacy() {
  const response = await fetch(prefix + "/v1/connect/authorize", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: legacy.clientId,
      redirect_uri: legacy.redirectUri,
      state: legacy.state,
    }),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const code = payload.code || payload.error?.code;
    if (typeof code === "string" && code.includes("_requires_")) throw new FeedbackError(copy.requirementUnmet);
    throw new FeedbackError(copy.cannotReturn);
  }
  const url = new URL(payload.redirect_to, window.location.origin);
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new FeedbackError(copy.badRedirect);
  window.location.assign(url);
}
async function finishLogin(result) {
  if (hasLegacyRequest) {
    await continueLegacy();
  } else if (oauthQuery || result.redirect === true) {
    finish(result, copy.signedIn);
  } else if (landingURL) {
    window.location.assign(landingURL);
  } else {
    showStatus(copy.signedIn);
  }
}
/** The signed-in user's id when they have no passkey and have not said "Maybe later" on this device. */
async function passkeyOfferUser() {
  if (!passkeySupported()) return "";
  try {
    if (!(await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())) return "";
    const session = await api("/get-session");
    const userId = session?.user?.id;
    if (!userId || remindAfter(userId) > Date.now()) return "";
    const passkeys = await api("/passkey/list-user-passkeys");
    return Array.isArray(passkeys) && passkeys.length === 0 ? userId : "";
  } catch {
    return "";
  }
}
const requestForm = document.querySelector("#request-code");
const verifyForm = document.querySelector("#verify-code");
const email = document.querySelector("#email");
const code = document.querySelector("#code");
const verify = document.querySelector("#verify");
const sentTo = document.querySelector("#sent-to");
const resend = document.querySelector("#resend");
let requestedEmail = "";
let resendTimer = 0;
// Bumped by every send and by Change, so a late reply for an earlier address is ignored.
let sendAttempt = 0;
const oauth = oauthQuery ? { oauth_query: oauthQuery } : {};
if (hasLegacyRequest) {
  api("/get-session").then(async (session) => {
    if (session?.user) await continueLegacy();
  }).catch((error) => showStatus(error instanceof FeedbackError ? error.message : copy.cannotReturn, "error"));
}
// The code step takes over the whole card; Change brings the other methods back.
const heading = document.querySelector(".intro h1");
const subtitle = document.querySelector(".intro .sub");
function showCodeStep(show) {
  document.querySelector("#other-methods").hidden = show;
  requestForm.hidden = show;
  verifyForm.hidden = !show;
  heading.textContent = show ? copy.codeTitle : copy.signIn;
  if (subtitle) subtitle.hidden = show;
}
function startResendCountdown() {
  clearInterval(resendTimer);
  const until = Date.now() + 60000;
  const tick = () => {
    const left = Math.ceil((until - Date.now()) / 1000);
    resend.disabled = left > 0;
    resend.textContent = left > 0 ? copy.resendIn.replace("{s}", left) : copy.resend;
    if (left <= 0) clearInterval(resendTimer);
  };
  tick();
  resendTimer = setInterval(tick, 1000);
}
async function sendCode(button, target) {
  const attempt = ++sendAttempt;
  let message = "";
  await act(button, async () => {
    try {
      await api("/email-otp/send-verification-otp", { email: target, type: "sign-in" });
      message = copy.sent;
    } catch (error) {
      // A code already went out within the last minute: it is still valid.
      if (error?.code !== "COOLDOWN") throw error;
      message = copy.sentRecently;
    }
  });
  if (!message || attempt !== sendAttempt) return;
  requestedEmail = target;
  sentTo.textContent = target;
  showCodeStep(true);
  code.value = "";
  code.focus();
  showStatus(message);
  startResendCountdown();
}
requestForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendCode(event.submitter, email.value.trim().toLowerCase());
});
resend.addEventListener("click", () => {
  if (!verify.disabled) sendCode(resend, requestedEmail);
});
document.querySelector("#change-email").addEventListener("click", () => {
  // Not while a code is being checked: that sign-in would finish for the old address.
  if (verify.disabled) return;
  sendAttempt++;
  clearInterval(resendTimer);
  showCodeStep(false);
  showStatus("");
  email.focus();
});
code.addEventListener("input", () => {
  const digits = code.value.replace(/[^0-9]/g, "").slice(0, 6);
  if (digits !== code.value) code.value = digits;
  if (digits.length === 6 && !verify.disabled) verifyForm.requestSubmit(verify);
});
verifyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  act(verify, async () => {
    const result = await api("/sign-in/email-otp", { email: requestedEmail, otp: code.value, ...oauth });
    // An app is waiting for this sign-in: its code expires and a later continuation
    // would use whatever session is current by then, so go back to the app right away.
    const userId = oauthQuery || hasLegacyRequest ? "" : await passkeyOfferUser();
    if (userId) showPasskeyOffer(userId, () => finishLogin(result));
    else await finishLogin(result);
  });
});
// After Google or GitHub, the account page offers a passkey and then goes on to next.
function offerThen(next) {
  return prefix + "/" + language + "/account?setup=1&next=" + encodeURIComponent(next);
}
for (const button of document.querySelectorAll("[data-provider]")) {
  button.addEventListener("click", () => act(button, async () => {
    const result = await api("/sign-in/social", {
      provider: button.dataset.provider,
      // OAuth clients continue straight to the authorization (Better Auth ignores this URL then),
      // and a legacy request returns to this page to finish at once. Only a plain sign-in gets the offer.
      callbackURL: oauthQuery || hasLegacyRequest ? window.location.href : offerThen(landingURL),
      disableRedirect: true,
      ...oauth,
    });
    if (!followRedirect(result.url)) throw new FeedbackError(copy.socialFailed);
  }));
}
let passkeyRequest = null;
/** Conditional mode feeds passkeys into the email field's autofill; it fails silently. */
async function passkeySignIn(conditional) {
  passkeyRequest?.abort();
  const request = passkeyRequest = new AbortController();
  const options = await api("/passkey/generate-authenticate-options");
  let credential = null;
  try {
    credential = await navigator.credentials.get({
      publicKey: PublicKeyCredential.parseRequestOptionsFromJSON(options),
      signal: request.signal,
      ...(conditional ? { mediation: "conditional" } : {}),
    });
  } catch (error) {
    if (conditional || error?.name === "AbortError") return;
    if (error?.name === "NotAllowedError") throw new FeedbackError(copy.passkeyCanceled);
    throw error;
  }
  if (!credential) {
    if (conditional) return;
    throw new FeedbackError(copy.passkeyCanceled);
  }
  let result;
  try {
    result = await api("/passkey/verify-authentication", { response: credential.toJSON(), ...oauth });
  } catch (error) {
    if (error?.code === "PASSKEY_NOT_FOUND") throw new FeedbackError(copy.passkeyUnknown);
    throw error;
  }
  await finishLogin(result);
}
function startPasskeyAutofill() {
  const credential = window.PublicKeyCredential;
  if (!credential?.parseRequestOptionsFromJSON || !credential.isConditionalMediationAvailable) return;
  credential.isConditionalMediationAvailable()
    .then((available) => available && passkeySignIn(true))
    .catch((error) => showStatus(error instanceof FeedbackError ? error.message : copy.failed, "error"));
}
const passkey = document.querySelector("#passkey");
passkey.addEventListener("click", async () => {
  if (!window.PublicKeyCredential?.parseRequestOptionsFromJSON) {
    showStatus(copy.passkeyUnsupported, "error");
    return;
  }
  await act(passkey, () => passkeySignIn(false));
  startPasskeyAutofill();
});
startPasskeyAutofill();`, attrs, copy.subtitle, "", brand.name?.trim() || "Passport");
}

/**
 * Passkey settings for the signed-in user. With setup, it is the one-time offer
 * after a first Google or GitHub sign-in and then continues to next.
 */
export function accountPage(
  location: PageLocation,
  user: { id: string; email: string },
  options: { setup: boolean; next: string; signIn: string; account: string; name?: string },
) {
  const copy = pageCopy[location.language];
  const productName = options.name?.trim() || "Passport";
  const attrs = `data-user-id="${escapeHtml(user.id)}" data-next="${escapeHtml(options.next)}" data-sign-in="${escapeHtml(options.signIn)}"`;
  if (options.setup) {
    // With nowhere to return to, the offer ends on the passkey settings.
    return page(location, copy.signedIn, "", passkeyOffer(copy, false), `
const mainEl = document.querySelector(".passport-card");
${passkeyScript}
const next = mainEl.dataset.next || ${scriptJson(options.account)};
if (!passkeySupported() || remindAfter(mainEl.dataset.userId) > Date.now()) window.location.replace(next);
else showPasskeyOffer(mainEl.dataset.userId, async () => window.location.assign(next));`, attrs, "", "", productName);
  }
  return page(location, copy.account, "", `
<p class="note">${copy.accountNote}</p>
<ul id="passkey-list" class="passkey-list"></ul>
<p id="passkey-empty" class="note center" hidden>${copy.passkeyNone}</p>
<div class="actions">
  <button id="passkey-add" type="button">${passkeyMark}${copy.passkeyAdd}</button>
  <button id="sign-in-again" type="button" class="secondary" hidden>${copy.signInAgain}</button>
</div>
${options.next ? `<a class="back" href="${escapeHtml(options.next)}">${copy.back}</a>` : ""}`, `
const mainEl = document.querySelector(".passport-card");
${passkeyScript}
const list = document.querySelector("#passkey-list");
const empty = document.querySelector("#passkey-empty");
const add = document.querySelector("#passkey-add");
const signInAgain = document.querySelector("#sign-in-again");
const dateFormat = new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : language, { dateStyle: "medium" });
function passkeyRow(item) {
  const row = document.createElement("li");
  const info = document.createElement("div");
  info.className = "info";
  const name = document.createElement("strong");
  name.textContent = item.name || copy.passkeyDefaultName;
  const meta = document.createElement("span");
  const added = item.createdAt ? copy.passkeyAdded.replace("{date}", dateFormat.format(new Date(item.createdAt))) : "";
  meta.textContent = [added, item.backedUp ? copy.passkeySynced : copy.passkeyDevice].filter(Boolean).join(" · ");
  info.append(name, meta);
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "secondary";
  remove.textContent = copy.passkeyRemove;
  remove.addEventListener("click", () => {
    if (!window.confirm(copy.passkeyRemoveConfirm)) return;
    act(remove, async () => {
      await api("/passkey/delete-passkey", { id: item.id });
      await loadPasskeys();
      showStatus(copy.passkeyRemoved);
    });
  });
  row.append(info, remove);
  return row;
}
async function loadPasskeys() {
  const passkeys = await api("/passkey/list-user-passkeys");
  list.replaceChildren(...passkeys.map(passkeyRow));
  empty.hidden = passkeys.length > 0;
}
loadPasskeys().catch((error) => showStatus(error instanceof FeedbackError ? error.message : copy.failed, "error"));
add.addEventListener("click", () => act(add, async () => {
  try {
    await createPasskey();
  } catch (error) {
    // Adding a passkey needs a recent sign-in (Better Auth's fresh session).
    if (error?.code === "SESSION_NOT_FRESH") {
      signInAgain.hidden = false;
      throw new FeedbackError(copy.reauth);
    }
    throw error;
  }
  await loadPasskeys();
  showStatus(copy.passkeySaved);
}));
signInAgain.addEventListener("click", () => window.location.assign(mainEl.dataset.signIn));`, attrs, copy.accountSub.replace("{email}", user.email), "", productName);
}

export function consentPage(location: PageLocation, query: string, client: string, scope: string, productName = "Passport") {
  const copy = pageCopy[location.language];
  return page(location, copy.consent, query, `
<dl>
  <dt>${copy.app}</dt><dd>${escapeHtml(client)}</dd>
  <dt>${copy.permissions}</dt><dd>${escapeHtml(scope || copy.defaultPermissions)}</dd>
</dl>
<form id="consent" class="actions">
  <button type="submit" value="allow">${copy.allow}</button>
  <button type="submit" value="deny" class="secondary">${copy.deny}</button>
</form>`, `
document.querySelector("#consent").addEventListener("submit", (event) => {
  event.preventDefault();
  act(event.submitter, async () => {
    finish(await api("/oauth2/consent", {
      accept: event.submitter.value === "allow",
      oauth_query: oauthQuery,
    }), copy.consentDone);
  });
});`, "", "", "", productName);
}

/** Post-login quiz for OAuth clients listed in QUIZ_CLIENTS. Only served when QUIZ_REGISTRATION=on. */
const quizStyle = `
  .quiz h2{font-size:18px;margin:0 0 6px}
  .quiz-note{margin:0 0 12px;color:var(--muted);font-size:14px;line-height:1.5}
  .quiz fieldset{margin:0 0 12px;padding:12px 14px;border:1px solid var(--line);border-radius:12px}
  .quiz legend{padding:0 4px;font-weight:600;line-height:1.5}
  .quiz .topic{display:inline-block;margin-left:6px;padding:0 8px;border-radius:10px;background:var(--bg);color:var(--muted);font-size:12px;font-weight:500}
  .quiz label{display:flex;gap:10px;align-items:flex-start;padding:6px 4px;cursor:pointer;line-height:1.45}
  .quiz label input{width:auto;margin:3px 0 0;flex:none}
  .quiz-review ol{margin:8px 0 0;padding-left:20px}
  .quiz-review li{margin-bottom:12px}
  .quiz-review ul{margin:4px 0;padding-left:18px}
  .quiz-review .right{color:#087443;font-weight:600}
  .quiz-review .wrong{color:#a32222;text-decoration:line-through}
  .quiz-review p{margin:4px 0;font-size:14px;color:var(--muted);line-height:1.5}
  .quiz-review a{color:#005040}`;

export function quizPage(location: PageLocation, query: string, learnBase = "", productName = "Passport") {
  const copy = quizCopy[location.language];
  const base = learnBase.trim() ? learnBase.trim().replace(/\/*$/, "/") : "";
  return page(location, copy.quizTitle, query, `
<section id="quiz" class="quiz" data-learn-base="${escapeHtml(base)}">
  <p id="quiz-note" class="quiz-note"></p>
  <form id="quiz-form" hidden><div id="quiz-questions"></div><button type="submit">${copy.quizSubmit}</button></form>
  <div id="quiz-review" class="quiz-review" hidden><h2>${copy.quizReview}</h2><ol id="quiz-review-list"></ol></div>
  <form id="quiz-continue" class="actions" hidden><button type="submit">${copy.quizContinue}</button></form>
</section>`, `
Object.assign(copy, ${JSON.stringify(copy)});
function fill(text, values) {
  return text.replace(/\\{(\\w+)\\}/g, (match, key) => key in values ? String(values[key]) : match);
}
function when(ms) {
  return new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : language, { dateStyle: "medium", timeStyle: "short" }).format(new Date(ms));
}
async function apiRaw(path, body) {
  const response = await fetch(prefix + "/api/auth" + path, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json", "X-Passport-Language": language },
    body: JSON.stringify(body),
  });
  return { response, payload: await response.json().catch(() => ({})) };
}
function quizError(response, payload) {
  const retry = typeof payload.retryAt === "number" ? when(payload.retryAt) : "";
  if (payload.code === "QUIZ_COOLDOWN") return new FeedbackError(fill(copy.quizCooldown, { time: retry }));
  if (payload.code === "QUIZ_LIMIT") return new FeedbackError(fill(copy.quizLimit, { time: retry }));
  if (payload.code === "QUIZ_ATTEMPT_INVALID") return new FeedbackError(copy.quizExpired);
  if (payload.code === "QUIZ_UNAVAILABLE" || response.status === 404) return new FeedbackError(copy.quizUnavailable);
  if (response.status === 429) return new FeedbackError(copy.rateLimited);
  return new FeedbackError(copy.failed);
}
const quizSection = document.querySelector("#quiz");
const quizForm = document.querySelector("#quiz-form");
const continueForm = document.querySelector("#quiz-continue");
let quizAttempt = null;
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function safeLink(href, label) {
  const learnBase = quizSection.dataset.learnBase;
  let url = null;
  try { url = href.startsWith("/") ? (learnBase ? new URL(href.replace(/^\\/+/, ""), learnBase) : null) : new URL(href); } catch {}
  if (!url || (url.protocol !== "https:" && url.protocol !== "http:")) return null;
  const link = element("a", "", label);
  link.href = url.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}
async function continueAuthorization() {
  const { response, payload } = await apiRaw("/oauth2/continue", { postLogin: true, oauth_query: oauthQuery });
  if (!response.ok) throw new FeedbackError(copy.cannotReturn);
  finish(payload, copy.signedIn);
}
function renderQuiz(payload) {
  quizAttempt = { id: payload.attemptId, count: payload.questions.length };
  const holder = document.querySelector("#quiz-questions");
  holder.replaceChildren();
  for (const question of payload.questions) {
    const fieldset = element("fieldset");
    const legend = element("legend", "", fill(copy.quizQuestion, { n: question.n }) + " ");
    legend.append(element("span", "topic", question.topic), document.createElement("br"), question.q);
    fieldset.append(legend);
    question.options.forEach((option, index) => {
      const label = element("label");
      const input = element("input");
      input.type = "radio";
      input.name = "quiz-" + question.n;
      input.value = String(index);
      label.append(input, element("span", "", String.fromCharCode(65 + index) + ". " + option));
      fieldset.append(label);
    });
    holder.append(fieldset);
  }
  document.querySelector("#quiz-note").textContent = fill(copy.quizNeeded, { total: payload.questions.length, pass: payload.passScore });
  quizForm.hidden = false;
}
function showReview(review) {
  const list = document.querySelector("#quiz-review-list");
  list.replaceChildren();
  for (const item of review ?? []) {
    const entry = element("li");
    entry.append(element("strong", "", item.q));
    const options = element("ul");
    item.options.forEach((option, index) => {
      const isRight = index === item.correct;
      const isChosen = index === item.chosen;
      if (!isRight && !isChosen) return;
      const line = element("li", isRight ? "right" : "wrong", option);
      line.append(" (" + (isRight ? copy.quizCorrect : copy.quizYourAnswer) + (isRight && isChosen ? " · " + copy.quizYourAnswer : "") + ")");
      options.append(line);
    });
    entry.append(options);
    if (item.explain) entry.append(element("p", "", item.explain));
    const links = element("p");
    if (item.source?.url) {
      const link = safeLink(item.source.url, copy.quizSource + (item.source.date ? " (" + item.source.date + ")" : ""));
      if (link) links.append(link);
    }
    for (const learn of item.learn ?? []) {
      const link = safeLink(learn.u, copy.quizLearn + ": " + learn.t);
      if (link) links.append(links.childNodes.length ? " · " : "", link);
    }
    if (links.childNodes.length) entry.append(links);
    list.append(entry);
  }
  document.querySelector("#quiz-review").hidden = !(review ?? []).length;
}
async function startQuiz() {
  const { response, payload } = await apiRaw("/quiz/start", {});
  if (!response.ok) throw quizError(response, payload);
  if (payload.status === "passed") return continueAuthorization();
  renderQuiz(payload);
}
startQuiz().catch((error) => showStatus(error instanceof FeedbackError ? error.message : copy.failed, "error"));
quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  act(event.submitter, async () => {
    if (!quizAttempt) throw new FeedbackError(copy.quizExpired);
    const answers = [];
    for (let n = 1; n <= quizAttempt.count; n++) {
      const picked = document.querySelector('input[name="quiz-' + n + '"]:checked');
      if (!picked) throw new FeedbackError(copy.quizAnswerAll);
      answers.push(Number(picked.value));
    }
    const attempt = quizAttempt;
    quizAttempt = null;
    const { response, payload } = await apiRaw("/quiz/submit", { attemptId: attempt.id, answers });
    quizForm.hidden = true;
    if (!response.ok) throw quizError(response, payload);
    showReview(payload.review);
    const values = { score: payload.score, total: payload.total, pass: payload.passScore };
    if (!payload.passed) throw new FeedbackError(fill(copy.quizFailed, { ...values, time: when(payload.retryAt) }));
    showStatus(fill(copy.quizPassed, values));
    continueForm.hidden = false;
    continueForm.querySelector("button").focus();
  });
});
continueForm.addEventListener("submit", (event) => {
  event.preventDefault();
  act(event.submitter, continueAuthorization);
});`, "", "", quizStyle, productName);
}
