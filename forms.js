/**
 * Densmore Drone Services — Seamless Background Form Handler & Native Demo Form
 * Submits directly to Jotform in the background via fetch (no-cors) so visitors
 * never leave densmoredroneservices.com and never see Jotform branding or redirects.
 */
(function () {
  "use strict";

  var CONTACT_EMAIL = "sales@densmoredroneservices.com";
  var CONTACT_PHONE_DISPLAY = "(281) 799-3259";
  var CONTACT_PHONE_HREF = "tel:2817993259";
  var MULTISPECTRAL_FORM_ID = "260397075726061";

  // ── 1. Inject Self-Contained Confirmation & Native Demo Form Styles ──
  var style = document.createElement("style");
  style.textContent =
    ".dds-form-success{text-align:center;padding:34px 24px;border-radius:14px;background:rgba(16,185,129,0.09);border:1px solid rgba(16,185,129,0.38);color:#f8fafc;animation:ddsFadeIn .3s ease;}" +
    ".dds-form-success-icon{width:64px;height:64px;border-radius:50%;margin:0 auto 18px;display:flex;align-items:center;justify-content:center;background:rgba(16,185,129,0.16);border:2px solid rgba(16,185,129,0.55);color:#34d399;}" +
    ".dds-form-success h3{font-family:'Outfit','Montserrat',sans-serif;font-size:1.55rem;font-weight:700;color:#ffffff;margin:0 0 10px 0;}" +
    ".dds-form-success p{color:#cbd5e1;font-size:0.95rem;line-height:1.6;max-width:460px;margin:0 auto 22px;}" +
    ".dds-success-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-bottom:18px;}" +
    ".dds-success-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 22px;border-radius:10px;font-family:inherit;font-size:0.92rem;font-weight:700;text-decoration:none;cursor:pointer;transition:all .2s ease;}" +
    ".dds-success-btn.primary{background:#00ff88;color:#06101e;border:none;}" +
    ".dds-success-btn.primary:hover{filter:brightness(1.06);transform:translateY(-1px);}" +
    ".dds-success-btn.secondary{background:rgba(255,255,255,0.08);color:#ffffff;border:1px solid rgba(255,255,255,0.2);}" +
    ".dds-success-btn.secondary:hover{background:rgba(255,255,255,0.15);transform:translateY(-1px);}" +
    ".dds-success-meta{font-size:0.82rem !important;color:#94a3b8 !important;margin-bottom:0 !important;}" +
    ".dds-success-meta a{color:#34d399;text-decoration:none;font-weight:600;}" +
    ".dds-success-meta a:hover{text-decoration:underline;}" +
    ".dds-form-error{margin-top:16px;padding:16px 18px;border-radius:10px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.4);color:#f8fafc;font-size:0.88rem;line-height:1.5;text-align:left;}" +
    ".dds-form-error h4{margin:0 0 6px 0;font-size:0.98rem;color:#fbbf24;}" +
    ".dds-form-error p{margin:0 0 12px 0;color:#cbd5e1;font-size:0.86rem;}" +
    ".dds-error-actions{display:flex;flex-wrap:wrap;gap:10px;}" +
    ".dds-error-actions a{display:inline-flex;align-items:center;padding:9px 16px;border-radius:8px;font-weight:700;font-size:0.85rem;text-decoration:none;}" +
    ".dds-error-actions a.primary{background:#00ff88;color:#06101e;}" +
    ".dds-error-actions a.secondary{background:rgba(255,255,255,0.1);color:#ffffff;border:1px solid rgba(255,255,255,0.2);}" +
    /* Light-card overrides (LiDAR card & Cotton/Corn/Rice landing page) */
    ".jotform-card .dds-form-success,.jotform-embed-box .dds-form-success{background:#f0fdf4;border-color:#86efac;color:#0f172a;}" +
    ".jotform-card .dds-form-success-icon,.jotform-embed-box .dds-form-success-icon{background:#dcfce7;border-color:#22c55e;color:#15803d;}" +
    ".jotform-card .dds-form-success h3,.jotform-embed-box .dds-form-success h3{color:#0f172a;}" +
    ".jotform-card .dds-form-success p,.jotform-embed-box .dds-form-success p{color:#475569;}" +
    ".jotform-card .dds-success-btn.primary,.jotform-embed-box .dds-success-btn.primary{background:#2E7D32;color:#ffffff;}" +
    ".jotform-card .dds-success-btn.secondary,.jotform-embed-box .dds-success-btn.secondary{background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;}" +
    ".jotform-card .dds-success-btn.secondary:hover,.jotform-embed-box .dds-success-btn.secondary:hover{background:#f8fafc;}" +
    ".jotform-card .dds-success-meta,.jotform-embed-box .dds-success-meta{color:#64748b !important;}" +
    ".jotform-card .dds-success-meta a,.jotform-embed-box .dds-success-meta a{color:#15803d;}" +
    ".jotform-card .dds-form-error,.jotform-embed-box .dds-form-error{background:#fffbeb;border-color:#fcd34d;color:#0f172a;}" +
    ".jotform-card .dds-form-error h4,.jotform-embed-box .dds-form-error h4{color:#b45309;}" +
    ".jotform-card .dds-form-error p,.jotform-embed-box .dds-form-error p{color:#475569;}" +
    ".jotform-card .dds-error-actions a.primary,.jotform-embed-box .dds-error-actions a.primary{background:#2E7D32;color:#ffffff;}" +
    ".jotform-card .dds-error-actions a.secondary,.jotform-embed-box .dds-error-actions a.secondary{background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;}" +
    /* Native Multispectral Demo Form — Dark theme (multispectral page) */
    ".dds-demo-form{text-align:left;padding:34px 30px;border-radius:16px;background:rgba(15,23,42,0.78);border:1px solid rgba(34,197,94,0.35);box-shadow:0 20px 44px rgba(0,0,0,0.35);}" +
    ".dds-demo-form .ddf-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}" +
    ".dds-demo-form .ddf-group{margin-bottom:18px;}" +
    ".dds-demo-form .ddf-label{display:block;font-size:0.86rem;font-weight:600;color:#e2e8f0;margin-bottom:7px;}" +
    ".dds-demo-form input[type='text'],.dds-demo-form input[type='email'],.dds-demo-form input[type='tel'],.dds-demo-form textarea{width:100%;padding:11px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.14);background:rgba(6,13,18,0.72);color:#f8fafc;font-family:inherit;font-size:0.94rem;box-sizing:border-box;transition:border-color .2s ease,box-shadow .2s ease;}" +
    ".dds-demo-form input:focus,.dds-demo-form textarea:focus{outline:none;border-color:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,0.2);}" +
    ".dds-demo-form textarea{min-height:82px;resize:vertical;}" +
    ".dds-demo-form .ddf-choices{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px 14px;}" +
    ".dds-demo-form .ddf-choices.ddf-stack{grid-template-columns:1fr;}" +
    ".dds-demo-form .ddf-choice{display:flex;align-items:center;gap:9px;padding:9px 12px;border-radius:8px;background:rgba(6,13,18,0.45);border:1px solid rgba(255,255,255,0.08);color:#cbd5e1;font-size:0.88rem;cursor:pointer;transition:border-color .2s ease,background .2s ease;}" +
    ".dds-demo-form .ddf-choice:hover{border-color:rgba(34,197,94,0.45);background:rgba(34,197,94,0.08);}" +
    ".dds-demo-form .ddf-choice input{width:16px;height:16px;accent-color:#22c55e;cursor:pointer;flex-shrink:0;}" +
    ".dds-demo-form .ddf-submit{width:100%;padding:14px 20px;border:none;border-radius:10px;background:#22c55e;color:#06101e;font-family:inherit;font-size:1rem;font-weight:700;cursor:pointer;transition:all .2s ease;margin-top:4px;}" +
    ".dds-demo-form .ddf-submit:hover{background:#4ade80;transform:translateY(-1px);}" +
    ".dds-demo-form .ddf-submit:disabled{opacity:.7;cursor:wait;transform:none;}" +
    ".dds-demo-form .ddf-note{text-align:center;font-size:0.82rem;color:#94a3b8;margin:12px 0 0 0;}" +
    /* Light theme override for cotton_corn_rice_ad_landing.html */
    ".dds-demo-form.dds-demo-light{background:#ffffff;border:none;box-shadow:none;padding:8px 4px;}" +
    ".dds-demo-form.dds-demo-light .ddf-label{color:#1f2937;}" +
    ".dds-demo-form.dds-demo-light input[type='text'],.dds-demo-form.dds-demo-light input[type='email'],.dds-demo-form.dds-demo-light input[type='tel'],.dds-demo-form.dds-demo-light textarea{background:#f9fafb;border:1.5px solid #d1d5db;color:#111827;}" +
    ".dds-demo-form.dds-demo-light input:focus,.dds-demo-form.dds-demo-light textarea:focus{background:#ffffff;border-color:#2E7D32;box-shadow:0 0 0 3px rgba(46,125,50,0.15);}" +
    ".dds-demo-form.dds-demo-light .ddf-choice{background:#f9fafb;border-color:#e5e7eb;color:#374151;}" +
    ".dds-demo-form.dds-demo-light .ddf-choice:hover{border-color:#2E7D32;background:#f0fdf4;}" +
    ".dds-demo-form.dds-demo-light .ddf-choice input{accent-color:#2E7D32;}" +
    ".dds-demo-form.dds-demo-light .ddf-submit{background:#E65100;color:#ffffff;}" +
    ".dds-demo-form.dds-demo-light .ddf-submit:hover{background:#cc4800;}" +
    ".dds-demo-form.dds-demo-light .ddf-note{color:#6b7280;}" +
    "@media(max-width:560px){.dds-demo-form{padding:24px 18px;}.dds-demo-form .ddf-row{grid-template-columns:1fr;}}" +
    "@keyframes ddsFadeIn{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:translateY(0);}}";
  document.head.appendChild(style);

  // ── 2. Render Native Multispectral Demo Forms (No Jotform Iframe) ──
  document.querySelectorAll('[data-densmore-embed="multispectral-demo"]').forEach(function (container) {
    var theme = container.getAttribute("data-theme") === "light" ? " dds-demo-light" : "";
    var source = container.getAttribute("data-source") || "multispectral";
    container.innerHTML =
      '<div class="dds-demo-form' + theme + '">' +
        '<form id="multispectral-demo-form" action="https://submit.jotform.com/submit/' + MULTISPECTRAL_FORM_ID + '" method="post" enctype="multipart/form-data" accept-charset="utf-8" autocomplete="on" data-source="' + source + '" data-form-kind="demo">' +
          '<input type="hidden" name="formID" value="' + MULTISPECTRAL_FORM_ID + '">' +
          '<input type="hidden" name="uploadServerUrl" value="https://upload.jotform.com/upload">' +
          '<input type="hidden" class="simple_spc" name="simple_spc" value="' + MULTISPECTRAL_FORM_ID + '-' + MULTISPECTRAL_FORM_ID + '">' +
          '<div class="ddf-group">' +
            '<span class="ddf-label">Which best describes you?</span>' +
            '<div class="ddf-choices ddf-stack">' +
              '<label class="ddf-choice"><input type="radio" name="q3_whichBest" value="I\'d like to schedule my FREE 50-acre demonstration" checked><span>I\'d like to schedule my FREE 50-acre demonstration</span></label>' +
              '<label class="ddf-choice"><input type="radio" name="q3_whichBest" value="I\'m just curious and have a few questions"><span>I\'m just curious and have a few questions</span></label>' +
            '</div>' +
          '</div>' +
          '<div class="ddf-row">' +
            '<div class="ddf-group">' +
              '<label class="ddf-label" for="ddf_first_name">First Name *</label>' +
              '<input type="text" id="ddf_first_name" name="q5_name[first]" placeholder="First name" autocomplete="given-name" required>' +
            '</div>' +
            '<div class="ddf-group">' +
              '<label class="ddf-label" for="ddf_last_name">Last Name *</label>' +
              '<input type="text" id="ddf_last_name" name="q5_name[last]" placeholder="Last name" autocomplete="family-name" required>' +
            '</div>' +
          '</div>' +
          '<div class="ddf-row">' +
            '<div class="ddf-group">' +
              '<label class="ddf-label" for="ddf_email">Email *</label>' +
              '<input type="email" id="ddf_email" name="q6_email" placeholder="you@farm.com" autocomplete="email" required>' +
            '</div>' +
            '<div class="ddf-group">' +
              '<label class="ddf-label" for="ddf_phone">Phone Number</label>' +
              '<input type="tel" id="ddf_phone" name="q7_phoneNumber[full]" placeholder="(281) 555-0199" autocomplete="tel">' +
            '</div>' +
          '</div>' +
          '<div class="ddf-group">' +
            '<span class="ddf-label">Preferred Method of Communication</span>' +
            '<div class="ddf-choices">' +
              '<label class="ddf-choice"><input type="checkbox" name="q35_preferredMethod[]" value="Phone call"><span>Phone call</span></label>' +
              '<label class="ddf-choice"><input type="checkbox" name="q35_preferredMethod[]" value="Text message"><span>Text message</span></label>' +
              '<label class="ddf-choice"><input type="checkbox" name="q35_preferredMethod[]" value="Email"><span>Email</span></label>' +
            '</div>' +
          '</div>' +
          '<div class="ddf-row">' +
            '<div class="ddf-group">' +
              '<label class="ddf-label" for="ddf_acres">Estimated Acreage</label>' +
              '<input type="text" id="ddf_acres" name="q34_estimatedAcreage" placeholder="e.g. 50 acres demo / 800 acres total">' +
            '</div>' +
            '<div class="ddf-group">' +
              '<label class="ddf-label" for="ddf_location">Field Location</label>' +
              '<input type="text" id="ddf_location" name="q33_location" placeholder="County, town, address, or coordinates">' +
            '</div>' +
          '</div>' +
          '<div class="ddf-group">' +
            '<span class="ddf-label">Crops</span>' +
            '<div class="ddf-choices">' +
              '<label class="ddf-choice"><input type="checkbox" name="q9_crops[]" value="Cotton"><span>Cotton</span></label>' +
              '<label class="ddf-choice"><input type="checkbox" name="q9_crops[]" value="Corn"><span>Corn</span></label>' +
              '<label class="ddf-choice"><input type="checkbox" name="q9_crops[]" value="Rice"><span>Rice</span></label>' +
              '<label class="ddf-choice"><input type="checkbox" name="q9_crops[]" value="Sorghum"><span>Sorghum</span></label>' +
              '<label class="ddf-choice"><input type="checkbox" name="q9_crops[]" value="Hay"><span>Hay</span></label>' +
              '<label class="ddf-choice"><input type="checkbox" name="q9_crops[]" value="Trees"><span>Trees</span></label>' +
            '</div>' +
          '</div>' +
          '<div class="ddf-group">' +
            '<label class="ddf-label" for="ddf_comments">Comments (optional)</label>' +
            '<textarea id="ddf_comments" name="q10_commentsoptional" placeholder="Anything else you want to add about your fields or timing…"></textarea>' +
          '</div>' +
          '<div style="display:none">Should be Empty: <input type="text" name="website" value=""></div>' +
          '<button type="submit" class="ddf-submit" id="multispectral-form-submit">Request Free 50-Acre Demo</button>' +
          '<p class="ddf-note">No strings attached. Typical response time: 2–4 business hours.</p>' +
        '</form>' +
      '</div>';
  });

  // ── 3. Helper: Build Pre-Filled Mailto Fallback if Network Fails ──
  function buildMailtoFallback(form, source) {
    var lines = ["Densmore Drone Services Inquiry (" + source + ")", "----------------------------------------"];
    var fd = new FormData(form);
    var grouped = {};
    fd.forEach(function (val, key) {
      if (/^(formID|uploadServerUrl|simple_spc|website|jsExecutionTracker|submitSource|buildDate)$/i.test(key)) return;
      if (val && typeof val === "object" && val.name) {
        val = val.name + " (attach file to email)";
      }
      var str = String(val || "").trim();
      if (!str) return;
      var label = key.replace(/^q\d+_/, "").replace(/\[\]$/, "").replace(/\[(.*?)\]/, " ($1)");
      if (!grouped[label]) grouped[label] = [];
      grouped[label].push(str);
    });
    Object.keys(grouped).forEach(function (k) {
      lines.push(k + ": " + grouped[k].join(", "));
    });
    var subject = encodeURIComponent("Densmore Drone Services Inquiry — " + source.toUpperCase());
    var body = encodeURIComponent(lines.join("\n"));
    return "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
  }

  // ── 4. Helper: Render In-Page Branded Confirmation Panel ──
  function showSuccessPanel(form) {
    var existing = form.parentNode.querySelector(".dds-form-success");
    if (existing) existing.remove();

    var isHome = window.location.pathname === "/" || window.location.pathname === "/index.html";
    var isDemo = form.getAttribute("data-form-kind") === "demo";

    var panel = document.createElement("div");
    panel.className = "dds-form-success";
    panel.setAttribute("role", "status");
    panel.setAttribute("aria-live", "polite");
    panel.innerHTML =
      '<div class="dds-form-success-icon" aria-hidden="true">' +
        '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
      '</div>' +
      '<h3>' + (isDemo ? "Demo Request Received!" : "Request Received!") + '</h3>' +
      '<p>Thank you for reaching out to Densmore Drone Services. We\'ve received your details and will follow up within <strong>2–4 business hours</strong>.</p>' +
      '<div class="dds-success-actions">' +
        '<button type="button" class="dds-success-btn primary" data-dds-reset>Submit Another Request</button>' +
        (isHome
          ? '<a href="#" class="dds-success-btn secondary" data-dds-top>Back to Top</a>'
          : '<a href="/" class="dds-success-btn secondary">Return to Homepage</a>') +
      '</div>' +
      '<p class="dds-success-meta">Need an urgent response? Call <a href="' + CONTACT_PHONE_HREF + '">' + CONTACT_PHONE_DISPLAY + '</a> or email <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.</p>';

    form.style.display = "none";
    form.parentNode.insertBefore(panel, form.nextSibling);

    var resetBtn = panel.querySelector("[data-dds-reset]");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        var err = form.querySelector(".dds-form-error");
        if (err) err.remove();
        panel.remove();
        form.style.display = "";
        form.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    var topBtn = panel.querySelector("[data-dds-top]");
    if (topBtn) {
      topBtn.addEventListener("click", function (ev) {
        ev.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    panel.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // ── 5. Intercept All Jotform-Backed Forms for Seamless Background Submission ──
  document.querySelectorAll('form[action*="submit.jotform.com"]').forEach(function (form) {
    if (form.getAttribute("data-dds-bound") === "true") return;
    form.setAttribute("data-dds-bound", "true");

    var isSubmitting = false;
    var conversionSent = false;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isSubmitting) return;

      if (typeof form.checkValidity === "function" && !form.checkValidity()) {
        if (typeof form.reportValidity === "function") form.reportValidity();
        return;
      }

      var sourceInput = form.querySelector('input[name="q6_sourcePage"], input[name="submitSource"]');
      var source = form.getAttribute("data-source") || (sourceInput ? sourceInput.value : "") || "website";

      // Honeypot spam trap
      var honeypot = form.querySelector('input[name="website"]');
      if (honeypot && honeypot.value.trim() !== "") {
        showSuccessPanel(form);
        return;
      }

      var submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
      var originalBtnText = submitBtn ? (submitBtn.tagName === "INPUT" ? submitBtn.value : submitBtn.textContent) : "";
      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        if (submitBtn.tagName === "INPUT") submitBtn.value = "Sending…";
        else submitBtn.textContent = "Sending…";
      }

      var endpoint = form.getAttribute("action");
      var formData = new FormData(form);

      fetch(endpoint, {
        method: "POST",
        body: formData,
        mode: "no-cors"
      })
        .then(function () {
          if (!conversionSent && typeof window.gtag === "function") {
            conversionSent = true;
            window.gtag("event", "conversion_event_submit_lead_form", {
              event_label: source
            });
          }
          showSuccessPanel(form);
        })
        .catch(function () {
          var existingErr = form.querySelector(".dds-form-error");
          if (existingErr) existingErr.remove();
          var mailtoHref = buildMailtoFallback(form, source);
          var errBox = document.createElement("div");
          errBox.className = "dds-form-error";
          errBox.setAttribute("role", "alert");
          errBox.innerHTML =
            '<h4>Connection Issue — Let\'s Still Get Your Quote</h4>' +
            '<p>We couldn\'t reach the submission server from your network. Click below to send your pre-filled inquiry by email, or call us right away:</p>' +
            '<div class="dds-error-actions">' +
              '<a class="primary" href="' + mailtoHref + '">Send Pre-Filled Email</a>' +
              '<a class="secondary" href="' + CONTACT_PHONE_HREF + '">Call ' + CONTACT_PHONE_DISPLAY + '</a>' +
            '</div>';
          form.appendChild(errBox);
          errBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        })
        .finally(function () {
          isSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            if (submitBtn.tagName === "INPUT") submitBtn.value = originalBtnText;
            else submitBtn.textContent = originalBtnText;
          }
        });
    });
  });
})();
