export function connectSocialAccount(platform: string) {
  return {
    platform,
    connected: false,
  };
}
