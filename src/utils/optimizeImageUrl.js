const UPLOAD_SEGMENT = "/upload/";

export function optimizeImageUrl(url, width = 800) {
  if (!url || !url.includes("res.cloudinary.com") || !url.includes(UPLOAD_SEGMENT)) {
    return url;
  }

  return url.replace(
    UPLOAD_SEGMENT,
    `${UPLOAD_SEGMENT}f_auto,q_auto,c_limit,w_${width}/`,
  );
}