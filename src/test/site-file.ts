/**
 * Where a site address's file lives in the repo: videos, sound and captions in media-source/
 * (served from R2 at media.takewon.com), everything else in public/.
 */
export function siteFile(url: string) {
  return /\.(mp4|webm|mov|mp3|m4a|wav|vtt)$/i.test(url) ? `media-source${url}` : `public${url}`;
}
