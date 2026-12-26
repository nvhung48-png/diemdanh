const API = 'https://script.google.com/macros/s/AKfycbwsXCK3jBDXk8peiox9QC9G7hC0KzOEogUz1CyBP84qXp5uOgdWV4e4qnMsjitVl-5RCg/exec';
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
