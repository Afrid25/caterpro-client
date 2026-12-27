const HOST = "https://res.cloudinary.com/";
const UPLOAD_PART = "/image/upload/";

export function isCloudinaryUrl(src) {
  return typeof src === "string" && src.startsWith(HOST);
}

/** The same photo at most `width` pixels wide, in the best format and quality for the browser. */
export function getCloudinaryUrl({ src, width }) {
  return src.replace(UPLOAD_PART, `${UPLOAD_PART}c_limit,f_auto,q_auto,w_${width}/`);
}
