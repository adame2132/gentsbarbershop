// Barber profiles for barber.html?id=<id>.
// To add cut photos: drop files in images/gallery/<id>/ and list them in that barber's gallery array.
// One service menu for the homepage and every barber page.
// shortcut: no prices or per-barber lists yet (old site has none); fill in once the shop sends them.
// Items marked "added" are standard barbershop services not named on the old site; confirm with the shop.
const SERVICES = [
  { group: 'Haircuts', items: [
    ['Traditional Haircut', 'Consult, wash, cut and a hot-lather straight razor neck finish.'],
    ['Fade Haircut', 'Skin, low, mid or high, blended clean.'],
    ['Flow Hawk Haircut', 'Longer on top, tight on the sides.'],
    ['Buzz Cut', 'One length all over, sharp edges.'], // added
    ['Little Gent Haircut', 'For the young gents.'],
  ]},
  { group: 'Shaves', items: [
    ['Hot Towel Face Shave', 'Hot lather, straight razor and a cool towel finish.'], // added
    ['Straight Razor Head Shave', 'Hot lather, hot towel, smooth finish.'],
  ]},
  { group: 'Beard & Grooming', items: [
    ['Haircut & Beard Trim', 'The full refresh in one chair.'],
    ['Beard Grooming', 'Shape, line up and hot towel.'],
    ['Goatee Trim', 'Quick clean-up between cuts.'],
    ['Line-Up', 'Crisp hairline and edges.'], // added
    ['Neck Clean-Up', 'Tidy the neckline between cuts.'], // added
  ]},
];
const SHOP_SERVICES = SERVICES.flatMap(g => g.items);
// Weekly hours, Sunday first, as [open, close] in 24h decimal (9.5 = 9:30am); null = off.
// shortcut: every barber uses the shop hours until the shop sends each barber's real schedule.
const SHOP_HOURS = [null, [9.5, 18.5], [9.5, 18.5], [9.5, 18.5], [9.5, 18.5], [9.5, 18.5], [9, 13]];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const fmtTime = h => { const m = Math.round((h % 1) * 60), hr = Math.floor(h) % 12 || 12;
  return `${hr}${m ? ':' + String(m).padStart(2, '0') : ''}${h < 12 ? 'am' : 'pm'}`; };

// Status line for a weekly schedule at a given day (0 = Sun) and hour (decimal).
function availability(hours, day, now) {
  const t = hours[day];
  if (t && now < t[0]) return { state: 'later', text: `In today from ${fmtTime(t[0])}` };
  if (t && now < t[1]) return { state: 'now', text: `In the chair now until ${fmtTime(t[1])}` };
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    if (hours[d]) return { state: 'off', text: `${t ? 'Done for today' : 'Off today'}. Back ${i === 1 ? 'tomorrow' : DAYS[d]} at ${fmtTime(hours[d][0])}` };
  }
  return { state: 'off', text: 'Not taking clients right now' };
}

// Current day and hour in Cedar City, whatever the visitor's timezone.
function cedarCityNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), hour: +p.hour + p.minute / 60 };
}

const BARBERS = [
  { id: 'joe', name: 'Joe Stull', role: 'Master Barber · since 2014',
    bio: ['Joe has been a master barber since 2014, classically trained in Las Vegas and Utah. He\'s known for clean fades, classic cuts and attention to detail.',
          'His approach: an old-school barbershop vibe, no rush, just quality work.'],
    specialties: ['Fades', 'Classic cuts', 'Beards'], services: SHOP_SERVICES, hours: SHOP_HOURS, gallery: [] },
  { id: 'abe', name: 'Abe Cram', role: 'Barber',
    bio: ['Abe loves meeting new clients and helping them figure out their next look. Not sure what you want? Start with Abe.'],
    specialties: [], services: SHOP_SERVICES, hours: SHOP_HOURS, gallery: [] },
  { id: 'austin', name: 'Austin Evans', role: 'Barber',
    bio: ['Austin comes from a long line of hairstylists and barbers, so the craft runs in the family. He enjoys meeting people and good conversation in the chair.'],
    specialties: [], services: SHOP_SERVICES, hours: SHOP_HOURS, gallery: [] },
  { id: 'trevor', name: 'Trevor Green', role: 'Barber · since 2017',
    bio: ['Trevor has been cutting hair since September 2017.'],
    specialties: [], services: SHOP_SERVICES, hours: SHOP_HOURS, gallery: [] },
  { id: 'harley', name: 'Harley Kerr', role: 'Barber · since 2019',
    bio: ['Harley has been cutting hair since 2019 and moved to Cedar City from Southern California in 2024.'],
    specialties: [], services: SHOP_SERVICES, hours: SHOP_HOURS, gallery: [] },
  { id: 'jacob', name: 'Jacob Anderson', role: 'Downstairs Barber',
    bio: ['Jacob runs the downstairs chair and puts customer service first. His goal is simple: you leave relaxed and looking sharp.'],
    specialties: [], services: SHOP_SERVICES, hours: SHOP_HOURS, gallery: [] },
];
