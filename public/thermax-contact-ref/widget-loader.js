/**
 * Thermax Search — host-page loader.
 *
 * What this file does:
 *  1. Looks for any element marked `data-thermax-search` on the host page
 *     (e.g. <button data-thermax-search>Search</button>) and binds a click
 *     handler that opens the search overlay.
 *  2. Injects a hidden iframe pointing at the widget route (defaults to
 *     this script's own origin + /widget). The iframe is fixed-position,
 *     full-viewport, transparent — it shows the overlay only.
 *  3. Listens for postMessage events from the iframe so we can close the
 *     overlay when the user dismisses it.
 *  4. Binds the global ⌘K / Ctrl+K shortcut to also open the overlay.
 *
 * To override the widget URL (e.g. when search is hosted on a different
 * domain than the host page), set `window.THERMAX_SEARCH_URL` before this
 * script runs:
 *
 *   <script>window.THERMAX_SEARCH_URL = "https://search.thermax.com/widget";</script>
 *   <script src="https://search.thermax.com/widget-loader.js" defer></script>
 *
 * Removing both <script> tags fully uninstalls the widget; nothing else
 * on the host page is touched.
 */
(function () {
  if (window.__thermaxSearchInstalled) return;
  window.__thermaxSearchInstalled = true;

  // Resolve the widget URL.
  function resolveWidgetUrl() {
    if (typeof window.THERMAX_SEARCH_URL === "string") return window.THERMAX_SEARCH_URL;
    // Use the origin this loader was served from. Falls back to current origin.
    var scriptEl = document.currentScript;
    var src = scriptEl && scriptEl.src ? scriptEl.src : "";
    try {
      var u = new URL(src || window.location.href);
      return u.origin + "/widget";
    } catch (e) {
      return "/widget";
    }
  }

  // Defensively normalize the widget URL.
  //
  //   1. Append trailing slash if missing. Without it, Apache/Drupal's mod_dir
  //      issues a 301 redirect from /widget → /widget/. If the server is
  //      misconfigured (e.g. UseCanonicalName with an http:// canonical) the
  //      redirect's Location header downgrades to http://, and Safari blocks
  //      it as mixed content inside the iframe. Chrome silently auto-upgrades
  //      via its mixed-content auto-upgrade for iframes; Safari does not.
  //      The user-visible symptom is "search does nothing on Safari" with a
  //      console error: [blocked] The page at https://… requested insecure
  //      content from http://…/thermax-search/widget/.
  //
  //   2. Force https:// when the host page is https://. Even if someone sets
  //      THERMAX_SEARCH_URL = "http://...", upgrade to match the page so we
  //      never trigger a mixed-content block.
  function normalizeWidgetUrl(url) {
    var pageProto = window.location.protocol;
    try {
      var u = new URL(url, window.location.href);
      if (pageProto === "https:" && u.protocol === "http:") u.protocol = "https:";
      // Add trailing slash if path has no file extension and no slash.
      var lastSlash = u.pathname.lastIndexOf("/");
      var lastDot = u.pathname.lastIndexOf(".");
      if (!u.pathname.endsWith("/") && lastDot <= lastSlash) {
        u.pathname = u.pathname + "/";
      }
      return u.toString();
    } catch (e) {
      // URL constructor failed (rare) — fall back to string fix-up.
      var out = url;
      if (pageProto === "https:" && out.indexOf("http://") === 0) {
        out = "https://" + out.slice(7);
      }
      if (out.indexOf("?") === -1 && out.indexOf("#") === -1 && !/\/[^\/]*\.[^\/]+$/.test(out) && out.charAt(out.length - 1) !== "/") {
        out += "/";
      }
      return out;
    }
  }

  var WIDGET_URL = normalizeWidgetUrl(resolveWidgetUrl());
  var iframe = null;
  var open = false;

  function ensureIframe() {
    if (iframe) return iframe;
    iframe = document.createElement("iframe");
    iframe.src = WIDGET_URL;
    iframe.title = "Thermax Search";
    iframe.setAttribute("aria-label", "Site search");
    // Explicit width/height attributes — iOS Safari has historically calculated
    // iframe height as 0 when only CSS is provided.
    iframe.setAttribute("width", "100%");
    iframe.setAttribute("height", "100%");
    iframe.setAttribute("frameborder", "0");
    iframe.style.cssText = [
      "position:fixed",
      "top:0",
      "left:0",
      "right:0",
      "bottom:0",
      "width:100%",
      "height:100%",
      "border:0",
      "z-index:2147483646",
      "display:none",
      "background:transparent",
      "color-scheme:light",
      "-webkit-overflow-scrolling:touch",
    ].join(";");
    iframe.allow = "clipboard-read; clipboard-write";
    document.body.appendChild(iframe);
    return iframe;
  }

  // Whether the iframe content has posted "ready". We use this to gate when
  // the iframe becomes display:block — see show() for why.
  var iframeReady = false;

  function show() {
    var f = ensureIframe();
    // Always reset to the fresh /widget/ overlay on every open. Without this,
    // if the user previously submitted a search, the iframe is still at
    // /search/?q=… and re-opening would show stale results instead of a
    // clean empty overlay.
    var navigatingFresh = false;
    try {
      var current = f.contentWindow && f.contentWindow.location && f.contentWindow.location.href;
      if (!current || current.indexOf(WIDGET_URL.replace(/\/$/, "")) === -1) {
        f.src = WIDGET_URL;
        navigatingFresh = true;
      }
    } catch (_) {
      f.src = WIDGET_URL;
      navigatingFresh = true;
    }
    if (navigatingFresh) iframeReady = false;
    open = true;

    // CRITICAL — keep the iframe display:none until either:
    //   (a) the React app inside posts {source:"thermax-search", type:"ready"},
    //   (b) the safety-net timer below decides we've waited long enough.
    //
    // Why: the iframe has background:transparent and z-index ~max. If we set
    // display:block immediately, on slow mobile (especially iOS Chrome) the
    // user sees the host page through the still-loading iframe but every tap
    // gets eaten by the invisible iframe — search button does nothing, the
    // hamburger menu does nothing, every link does nothing. Until the iframe
    // is ready, no display:block, no scroll lock, no postMessage. The host
    // page stays fully interactive.
    if (iframeReady) {
      revealIframe(f);
    } else {
      // Safety net: if "ready" never comes (network failure, CSP block,
      // bundle 4xx/5xx, JS exception inside the iframe), reveal the iframe
      // anyway after 4s so the user gets *something* — and crucially they
      // can still close it because the iframe content includes a backdrop
      // close button. If the iframe is permanently broken they can refresh.
      setTimeout(function () {
        if (open && !iframeReady) revealIframe(f);
      }, 4000);
    }
  }

  function revealIframe(f) {
    f.style.display = "block";
    // If the iframe was previously hidden, tell it to re-open the overlay.
    try {
      f.contentWindow &&
        f.contentWindow.postMessage(
          { source: "thermax-search-host", type: "open" },
          "*",
        );
    } catch (_) {}
    // Lock host scroll while overlay is up. Cleared on hide() and on
    // pageshow (defensive, in case the iframe never loaded — see below).
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }

  function hide() {
    if (iframe) iframe.style.display = "none";
    open = false;
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }

  // Defensive: if the user navigates back to the host page (Safari bfcache),
  // ensure scroll is not stuck-locked from a previous overlay session.
  window.addEventListener("pageshow", function () {
    if (!open) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
  });

  // Listen for postMessage events from the iframe content.
  //   - "ready": iframe React app has mounted. Safe to reveal.
  //   - "close": user dismissed the overlay (Esc / X / backdrop click).
  window.addEventListener("message", function (e) {
    var d = e && e.data;
    if (!d || d.source !== "thermax-search") return;
    if (d.type === "ready") {
      iframeReady = true;
      // If the user already tapped the trigger and we've been waiting for
      // ready, reveal now. If they haven't tapped yet, just remember.
      if (open && iframe && iframe.style.display !== "block") revealIframe(iframe);
    } else if (d.type === "close") {
      hide();
    }
  });

  // Bind triggers: any [data-thermax-search] element opens the overlay on click.
  function bindTriggers() {
    var els = document.querySelectorAll("[data-thermax-search]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.__thermaxBound) continue;
      el.__thermaxBound = true;
      el.addEventListener("click", function (ev) {
        ev.preventDefault();
        show();
      });
    }
  }

  // Bind the global ⌘K / Ctrl+K shortcut.
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      open ? hide() : show();
    }
    if (e.key === "Escape" && open) hide();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindTriggers);
  } else {
    bindTriggers();
  }

  // Re-bind whenever the host page injects new triggers (single-page app, etc.)
  var mo = new MutationObserver(bindTriggers);
  mo.observe(document.body, { childList: true, subtree: true });

  // Public API for programmatic control.
  window.ThermaxSearch = {
    open: show,
    close: hide,
    toggle: function () { open ? hide() : show(); },
  };
})();
