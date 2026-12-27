const API = 'https://script.google.com/macros/s/AKfycbzo114Kk16hmqO-E_YVpXY7m7_QnVfcaWHkOQ_yEfaiyMkCI6wWP5934xYab80UPG-1xw/exec';
async function api(data) {
  const res = await fetch(API, { method: 'POST', body: JSON.stringify(data) });
  const j = await res.json();
  if (j.error) throw new Error(j.error);
  return j;
}
const locate = () => new Promise((ok, no) => {
  const loi = {
    1: 'Bạn chưa cho phép vị trí. Vào cài đặt trang web (biểu tượng ổ khóa) → Vị trí → Cho phép, rồi tải lại trang.',
    2: 'Không lấy được vị trí. Hãy bật Vị trí (GPS) trên điện thoại rồi bấm Điểm danh lại.',
    3: 'Lấy vị trí quá lâu. Kiểm tra đã bật GPS, rồi bấm Điểm danh lại.'
  };
  navigator.geolocation.getCurrentPosition(
    p => ok({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }),
    e => no(new Error(loi[e.code])),
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
});
