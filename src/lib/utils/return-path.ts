export function getReturnPath(value: string | null) {
  const path = value?.trim();
  return path && /^\/(?![/\\])/.test(path) && !/[\r\n\t]/.test(path)
    ? path
    : "/";
}
