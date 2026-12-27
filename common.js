const API = 'https://script.google.com/macros/s/AKfycbxG4EvxQnVKG_mQXuuKyczTZYCkD5Zrrr1U342EOP2XmOYlhvVZ3iJNdNa_z1hVhoT1fg/exec';
async function api(data) {
  const res = await fetch(API, { method: 'POST', body: JSON.stringify(data) });
  const j = await res.json();
  if (j.error) throw new Error(j.error);
  return j;
}
const locate = () => new Promise((ok, no) => navigator.geolocation.getCurrentPosition(
  p => ok({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }),
  () => no(new Error('Bạn cần cho phép truy cập vị trí')),
  { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }));
