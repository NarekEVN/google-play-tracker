export const extractPackageName = (input: string): string => {
  const urlMatch = input.match(/[?&]id=([a-zA-Z0-9._]+)/)
  if (urlMatch) return urlMatch[1]
  return input.trim()
}

export const buildPlayStoreUrl = (packageName: string): string =>
  `https://play.google.com/store/apps/details?id=${packageName}`
