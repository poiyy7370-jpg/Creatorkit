"use client";

export default function PWAInstallButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("creatorkit:install"))}
      className="btn inline-flex items-center gap-2"
    >
      <span aria-hidden="true">↓</span>
      Install CreatorKit
    </button>
  );
}
