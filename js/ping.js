const REGIONS = [
  { id: "na", short: "NA", name: "North America (Main)", ip: "play.arch.mc", location: "US East / Central", probeUrl: "https://arch.mc" },
  { id: "eu", short: "EU", name: "Europe Proxy", ip: "eu.arch.mc", location: "Frankfurt / London", probeUrl: "https://arch.mc" },
  { id: "as", short: "AS", name: "Asia Proxy", ip: "as.arch.mc", location: "Singapore / Tokyo", probeUrl: "https://arch.mc" },
  { id: "au", short: "AU", name: "Oceania / Australia", ip: "au.arch.mc", location: "Sydney, NSW · Closest to AU/NZ", probeUrl: "https://arch.mc" }
];

let pingResults = {};
let selectedRegionId = "au";
let bestRegionId = null;

async function measurePing(url) {
  const start = performance.now();
  try {
    await fetch(url, { mode: "no-cors", cache: "no-store" });
    return Math.round(performance.now() - start);
  } catch {
    return Math.round(performance.now() - start);
  }
}

function selectRegion(regionId) {
  selectedRegionId = regionId;
  const reg = REGIONS.find((r) => r.id === regionId) || REGIONS[0];
  const ms = pingResults[regionId];

  document.querySelectorAll(".map-region").forEach((z) => {
    z.classList.toggle("active", z.dataset.region === regionId);
  });
  document.querySelectorAll(".map-pin").forEach((p) => {
    p.classList.toggle("active", p.dataset.region === regionId);
  });

  document.getElementById("detailName").textContent = reg.name;
  document.getElementById("detailLocation").textContent = reg.location;
  document.getElementById("detailIp").textContent = reg.ip;

  const statusEl = document.getElementById("detailStatus");
  statusEl.textContent = regionId === bestRegionId ? "⚡ FASTEST REGION FOR YOU" : "SELECTED REGION";
  statusEl.style.color = regionId === bestRegionId ? "#34d399" : "#38bdf8";

  const pingEl = document.getElementById("detailPing");
  if (typeof ms === "number") {
    pingEl.textContent = `${ms} ms`;
    pingEl.className = `ping-pill-big ${ms > 180 ? "high" : ms > 95 ? "med" : ""}`;
  } else {
    pingEl.textContent = "Testing...";
    pingEl.className = "ping-pill-big";
  }

  renderMiniList();
}

function renderMiniList() {
  const miniList = document.getElementById("regionMiniList");
  miniList.innerHTML = REGIONS.map((r) => {
    const ms = pingResults[r.id];
    const badge = typeof ms === "number" ? `${ms}ms` : "...";
    const color = ms > 180 ? "#f87171" : ms > 95 ? "#facc15" : "#34d399";
    return `
      <button type="button" class="mini-reg-btn ${r.id === selectedRegionId ? "active" : ""}" data-id="${r.id}">
        <span>${r.short}</span>
        <span style="color:${color}">${badge}</span>
      </button>`;
  }).join("");

  miniList.querySelectorAll(".mini-reg-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectRegion(btn.dataset.id));
  });
}

async function scanAllRegions() {
  pingResults = {};
  bestRegionId = null;
  selectRegion(selectedRegionId);

  let lowestMs = Infinity;
  for (const r of REGIONS) {
    const ms = await measurePing(r.probeUrl);
    pingResults[r.id] = ms;
    if (ms < lowestMs) {
      lowestMs = ms;
      bestRegionId = r.id;
    }
    selectRegion(selectedRegionId);
  }

  if (bestRegionId) {
    document.getElementById(`pin-${bestRegionId}`)?.classList.add("best");
    selectRegion(bestRegionId);
  }
}

document.querySelectorAll(".map-region, .map-pin").forEach((el) => {
  el.addEventListener("click", () => selectRegion(el.dataset.region));
});

document.getElementById("retestPingBtn").addEventListener("click", scanAllRegions);

document.getElementById("copyRegionIpBtn").addEventListener("click", (e) => {
  const ip = document.getElementById("detailIp").textContent;
  navigator.clipboard.writeText(ip);
  e.target.textContent = "Copied!";
  setTimeout(() => (e.target.textContent = "Copy IP"), 1300);
});

scanAllRegions();
