/**
 * The Media page (M-05, M-06, N-12, N-18).
 *
 * TRAILER_APPROVED stays false until the owner signs off the spoiler review (A-06, decision D6):
 * 7 - Documentation/Enuk/Marketing/Enuk_Trailer_Spoiler_Review_2026-12-11.md. The encodes wait in the
 * git-ignored `media-pending/` folder. To publish: move them to public/media/ and set this to true.
 */
export const TRAILER_APPROVED = false;

export const TRAILER = {
  title: "ENUK – Tales of Luna · Intro (60 s)",
  mp4: "/media/enuk-trailer-1080p.mp4",
  webm: "/media/enuk-trailer-1080p.webm",
  poster: "/media/enuk-trailer-poster.jpg",
  captions: "/media/enuk-trailer-1080p.en.vtt",
  duration: 61,
};
