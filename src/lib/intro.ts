/**
 * Batch 16 The intro film: plays on every arrival at the site (every full page load, on any page),
 * before the title screen or anything else. Moving between pages inside the site does not replay it.
 *
 * Decided before first paint by INTRO_BOOT_SCRIPT, so the page never flashes before the film:
 * `<html data-intro="show">` while it plays, "done" after, "off" where it never plays
 * (the print pages, the dev kit, and automated tests that set `window.__ENUK_NO_INTRO__`).
 */
export const INTRO = {
  src: "/media/intro/enuk-intro.mp4",
  srcSmall: "/media/intro/enuk-intro-360.mp4",
  poster: "/media/intro/enuk-intro.jpg",
  width: 1280,
  height: 720,
  length: "0:20",
  /** The film is mixed loud: it plays at 25 % (owner, 2026-12-20). iPhones ignore page volume. */
  volume: 0.25,
};

/** Ask the intro to play again (the "Watch the intro" button on the From the Game page). */
export const INTRO_REPLAY_EVENT = "enuk:intro";

export const INTRO_BOOT_SCRIPT = `(function(){try{var d=document.documentElement;d.dataset.intro=(window.__ENUK_NO_INTRO__||/^\\/(print|dev)(\\/|$)/.test(location.pathname))?'off':'show'}catch(e){}})();`;
