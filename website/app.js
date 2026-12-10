const GITHUB_REPO = "Aariso0/helper";
const LATEST_RELEASE_API = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
const LATEST_RELEASE_PAGE = `https://github.com/${GITHUB_REPO}/releases/latest`;

function initScreenshotSlots() {
  const screens = document.querySelectorAll(".device-screen");
  screens.forEach((screen) => {
    const img = screen.querySelector("img");
    if (!img) {
      screen.classList.add("is-missing");
      return;
    }

    const markMissing = () => screen.classList.add("is-missing");
    const markLoaded = () => screen.classList.remove("is-missing");

    img.addEventListener("error", markMissing);
    img.addEventListener("load", markLoaded);

    if (img.complete && img.naturalWidth === 0) {
      markMissing();
    }
  });
}

function initCommandBar() {
  const titleEl = document.getElementById("command-preview-title");
  const detailEl = document.getElementById("command-preview-detail");
  const items = document.querySelectorAll(".command-item");

  items.forEach((item) => {
    item.addEventListener("click", () => {
      items.forEach((btn) => {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-selected", "false");
      });
      item.classList.add("is-active");
      item.setAttribute("aria-selected", "true");

      if (titleEl && item.dataset.cmdTitle) {
        titleEl.textContent = item.dataset.cmdTitle;
      }
      if (detailEl && item.dataset.cmdDetail) {
        detailEl.textContent = item.dataset.cmdDetail;
      }
    });
  });
}

function formatBytesToMb(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function resolveLatestApk() {
  const buttons = document.querySelectorAll("[data-apk-download]");
  const tagEls = document.querySelectorAll("[data-release-tag]");
  const metaEl = document.querySelector("[data-release-meta]");
  const statusEl = document.getElementById("download-status");

  try {
    const response = await fetch(LATEST_RELEASE_API, {
      headers: { Accept: "application/vnd.github+json" }
    });

    if (!response.ok) {
      throw new Error(`GitHub API ${response.status}`);
    }

    const release = await response.json();
    const assets = Array.isArray(release.assets) ? release.assets : [];
    const apkAsset = assets.find(
      (asset) => typeof asset.name === "string" && asset.name.toLowerCase().endsWith(".apk")
    );

    const versionTag = release.tag_name || "latest";
    tagEls.forEach((el) => {
      el.textContent = versionTag;
    });

    if (apkAsset && apkAsset.browser_download_url) {
      buttons.forEach((btn) => {
        btn.setAttribute("href", apkAsset.browser_download_url);
        btn.setAttribute("download", apkAsset.name);
      });

      const sizeText = formatBytesToMb(apkAsset.size);
      const sizeSegment = sizeText ? ` · ${sizeText}` : "";
      if (metaEl) {
        metaEl.textContent = `Android 7.0+ · ${apkAsset.name}${sizeSegment} · 100% Offline`;
      }
      if (statusEl) {
        statusEl.textContent = `Direct download ready: ${apkAsset.name} (${versionTag}${sizeSegment})`;
      }
      return;
    }

    buttons.forEach((btn) => {
      btn.setAttribute("href", release.html_url || LATEST_RELEASE_PAGE);
    });
  } catch {
    buttons.forEach((btn) => {
      btn.setAttribute("href", LATEST_RELEASE_PAGE);
    });
    if (statusEl) {
      statusEl.textContent = "Downloads the latest signed APK from GitHub Releases.";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initScreenshotSlots();
  initCommandBar();
  resolveLatestApk();
});
