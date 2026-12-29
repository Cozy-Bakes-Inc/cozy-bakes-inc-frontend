import type { ImageProps } from "next/image";

export const FALLBACK_IMAGE_SRC = "/images/logo.png";

const IMAGE_HOST = "api.cozybakesinc.com";

export function normalizeImageSrc(
  src: ImageProps["src"] | string | null | undefined,
): ImageProps["src"] | string {
  if (typeof src !== "string") return src || FALLBACK_IMAGE_SRC;

  const trimmedSrc = src.trim();
  if (!trimmedSrc) return FALLBACK_IMAGE_SRC;

  if (trimmedSrc.startsWith("/public/")) {
    return trimmedSrc.replace(/^\/public/, "");
  }

  if (!/^https?:\/\//i.test(trimmedSrc)) {
    return trimmedSrc;
  }

  try {
    const url = new URL(trimmedSrc);

    if (url.hostname === "cozybakesinc.apianca.online") {
      url.hostname = IMAGE_HOST;
    }

    if (url.hostname === IMAGE_HOST) {
      url.protocol = "https:";
      return url.href;
    }
  } catch {
    return FALLBACK_IMAGE_SRC;
  }

  return FALLBACK_IMAGE_SRC;
}

export function isFallbackImageSrc(src: string | null | undefined) {
  return normalizeImageSrc(src) === FALLBACK_IMAGE_SRC;
}

