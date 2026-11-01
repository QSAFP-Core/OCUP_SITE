// Renders the validation status grid from validation-status.json.
// This is the single source of truth for body-map colors and evidence text —
// update the JSON as evidence moves from red -> amber -> green, not this file.
// (FALLBACK below mirrors the JSON and is only used for local file:// testing.)

(function () {
  var FALLBACK = {
    "zones": [
      {
        "id": "mission",
        "label": "Head / Crown",
        "layer": "Mission layer",
        "light": "none",
        "items": [
          "Human-governed temporal authority for the autonomous era",
          "Pro-AI, pro-scale, pro-trust",
          "Machines must not become the source of their own continued authority"
        ]
      },
      {
        "id": "principle",
        "label": "Chest / Core",
        "layer": "Authority principle layer",
        "light": "none",
        "items": [
          "Bounded, capability-specific temporal authority",
          "Human-governed validation (QVN)",
          "No machine self-extension",
          "Auditability and provenance"
        ]
      },
      {
        "id": "evidence",
        "label": "Torso",
        "layer": "Software reference evidence",
        "light": "green",
        "items": [
          "Rust reference control plane: 18 deterministic scenarios, 18 of 18 assertions passing",
          "Level 6D local deterministic robotics/autonomy benchmark evidence",
          "Level 6E clean-tree provenance",
          "Level 7G local publication-readiness gating",
          "Pilot portal live: Scenario Matrix and Audit Events browser-visible"
        ]
      },
      {
        "id": "fpga",
        "label": "Spine / Lower torso",
        "layer": "FPGA Phase I hardware evidence",
        "light": "green",
        "items": [
          "Phase I complete on a physical AMD Kria KR260 reference board",
          "Host-driven MMIO grant and closure recorded on the STATUS surface",
          "Post-closure reassertion confirmed by CONTROL readback; no reopen recorded",
          "Reproduced across corrected-wrapper runs from sealed records (one board, one operator setup)",
          "Earlier RTL simulation and synthesis milestones: exact expiry, capability gating, quorum-conditioned grants (simulation, not hardware)"
        ]
      },
      {
        "id": "next",
        "label": "Hips / Upper legs",
        "layer": "Next validation layer (Phase II)",
        "light": "amber",
        "items": [
          "Trusted monotonic time and state continuity",
          "Secure key custody and remote attestation",
          "Signed evidence export; hostile-host and alternate-path bypass evaluation",
          "Semiconductor and platform evaluation partners",
          "Hosted evidence ingestion and authenticated reviewer portal"
        ]
      },
      {
        "id": "frontier",
        "label": "Lower legs / Feet",
        "layer": "Real-world embodiment frontier",
        "light": "red",
        "items": [
          "No physical robotics or actuator system has been controlled by OCUP yet; Phase I did not demonstrate physical resource cut-off",
          "No Optimus/Tesla or other named platform tested",
          "No live distributed validator network",
          "No production HSM signing or key custody",
          "No independent third-party reproduction yet",
          "No production enforcement or certification claim"
        ]
      }
    ]
  };

  function render(data) {
    var grid = document.getElementById("statusGrid");
    if (!grid) return;
    grid.innerHTML = "";

    data.zones.forEach(function (zone) {
      var card = document.createElement("article");
      card.className = "status-card";
      card.setAttribute("data-light", zone.light);
      card.setAttribute("data-zone", zone.id);

      var head = document.createElement("div");
      head.className = "status-card__head";
      var dot = document.createElement("span");
      dot.className = "status-card__dot";
      var label = document.createElement("span");
      label.className = "status-card__label";
      label.textContent = zone.label;
      head.appendChild(dot);
      head.appendChild(label);

      var layer = document.createElement("h3");
      layer.className = "status-card__layer";
      layer.textContent = zone.layer;

      var list = document.createElement("ul");
      list.className = "status-card__items";
      zone.items.forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });

      card.appendChild(head);
      card.appendChild(layer);
      card.appendChild(list);
      grid.appendChild(card);
    });
  }

  function init() {
    fetch("validation-status.json")
      .then(function (res) {
        if (!res.ok) throw new Error("status fetch failed");
        return res.json();
      })
      .then(render)
      .catch(function () {
        // Local file:// testing (no server) falls back to inline data.
        render(FALLBACK);
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
