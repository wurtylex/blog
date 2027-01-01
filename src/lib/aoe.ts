// Anywhere on Earth is UTC−12. IANA's Etc/GMT names reverse the offset sign.
export const aoeYear = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Etc/GMT+12',
  year: 'numeric',
});
