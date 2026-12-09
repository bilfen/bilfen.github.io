/* ============================================================
   BİLFEN DİGİQUEST — ORTAK BETİK
   Tema, bildirim, demo veri ve yerel kayıt yardımcıları.
   Bu dosya statik önizlemedir: sunucuya bağlanmaz, veriyi
   yalnızca tarayıcının localStorage alanında tutar.
   ============================================================ */
(function () {
  'use strict';

  var html = document.documentElement;

  /* ---------- Tema ---------- */
  function temaUygula(koyu) {
    html.setAttribute('data-tema', koyu ? 'koyu' : 'acik');
    var b = document.getElementById('temaBtn');
    if (b) {
      b.textContent = koyu ? '☀' : '☾';
      b.title = koyu ? 'Açık temaya geç' : 'Koyu temaya geç';
      b.setAttribute('aria-label', b.title);
      b.setAttribute('aria-pressed', koyu ? 'true' : 'false');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', koyu ? '#070d1a' : '#eef5ff');
  }
  try { temaUygula(localStorage.getItem('bt_tema') === 'koyu'); } catch (e) { temaUygula(false); }
  var tb = document.getElementById('temaBtn');
  if (tb) {
    tb.addEventListener('click', function () {
      var koyu = html.getAttribute('data-tema') !== 'koyu';
      temaUygula(koyu);
      try { localStorage.setItem('bt_tema', koyu ? 'koyu' : 'acik'); } catch (e) {}
    });
  }

  /* ---------- Bildirim ---------- */
  var zaman;
  window.dqBildir = function (metin) {
    var el = document.getElementById('bildirim');
    if (!el) return;
    el.textContent = metin;
    el.classList.add('gorunur');
    clearTimeout(zaman);
    zaman = setTimeout(function () { el.classList.remove('gorunur'); }, 3800);
  };

  /* ---------- Yerel kayıt ---------- */
  window.dqOku = function (anahtar, varsayilan) {
    try {
      var v = localStorage.getItem(anahtar);
      return v === null ? varsayilan : JSON.parse(v);
    } catch (e) { return varsayilan; }
  };
  window.dqYaz = function (anahtar, deger) {
    try { localStorage.setItem(anahtar, JSON.stringify(deger)); return true; }
    catch (e) { return false; }
  };

  /* ---------- Seviyeler ---------- */
  var IPT_RENK = ['#f59e0b', '#22c55e', '#38bdf8', '#a78bfa', '#f472b6', '#facc15'];
  window.DQ_SEVIYELER = (function () {
    var l = [], n;
    for (n = 1; n <= 7; n++) l.push({ kod: 's' + n, no: n, ad: n + '. Sınıf', tur: 'sinif', renk: '#2563eb', kisa: n + '. Sınıf' });
    for (n = 2; n <= 7; n++) l.push({ kod: 'i' + n, no: n, ad: n + ' IPT', tur: 'ipt', renk: IPT_RENK[n - 2], kisa: n + ' IPT' });
    return l;
  })();
  window.DQ_seviye = function (kod) {
    var l = window.DQ_SEVIYELER, i;
    for (i = 0; i < l.length; i++) if (l[i].kod === kod) return l[i];
    return null;
  };

  /* ---------- Demo etkinlikler ---------- */
  var VARSAYILAN_ETKINLIKLER = [
    { id: 'carkifelek', ad: 'Sınıf Çarkıfeleği', aciklama: 'Tanışma ve oturma planı için animasyonlu isim çarkı.', emoji: '🎡', k1: '#f59e0b', k2: '#ef4444', siniflar: [1, 2, 3, 4, 5, 6, 7], iptler: [2, 3, 4, 5, 6, 7], sure: '10–15 dk', tur: 'Tahta' },
    { id: 'algoritma', ad: 'Algoritma Macerası', aciklama: 'Adım adım düşünme ve sıralama becerisi.', emoji: '🧭', k1: '#2563eb', k2: '#06b6d4', siniflar: [3, 4, 5, 6, 7], iptler: [3, 4, 5, 6, 7], sure: '20 dk', tur: 'Oyun' },
    { id: 'klavye', ad: 'Klavye Kahramanı', aciklama: 'Doğru parmak kullanımıyla hızlı yazma yarışı.', emoji: '⌨️', k1: '#7c3aed', k2: '#ec4899', siniflar: [2, 3, 4, 5, 6, 7], iptler: [2, 3, 4, 5, 6, 7], sure: '15 dk', tur: 'Oyun' },
    { id: 'vatandaslik', ad: 'Dijital Vatandaşlık', aciklama: 'Güvenli internet, gizlilik ve nezaket senaryoları.', emoji: '🛡️', k1: '#0ea5e9', k2: '#2563eb', siniflar: [4, 5, 6, 7], iptler: [4, 5, 6, 7], sure: '25 dk', tur: 'Ders' },
    { id: 'yapayzeka', ad: 'Yapay Zekâ Atölyesi', aciklama: 'Yapay zekâ nedir, nasıl öğrenir? Küçük deneyler.', emoji: '🤖', k1: '#8b5cf6', k2: '#6366f1', siniflar: [5, 6, 7], iptler: [5, 6, 7], sure: '30 dk', tur: 'Atölye' },
    { id: 'kodblok', ad: 'Kod Blokları', aciklama: 'Blok tabanlı kodlama ile ilk programını yaz.', emoji: '🧩', k1: '#22c55e', k2: '#06b6d4', siniflar: [2, 3, 4, 5], iptler: [2, 3, 4, 5], sure: '20 dk', tur: 'Oyun' },
    { id: 'eslestirme', ad: 'Donanım Eşleştirme', aciklama: 'Giriş, çıkış ve işlem birimlerini eşleştir.', emoji: '🖥️', k1: '#f97316', k2: '#facc15', siniflar: [3, 4, 5, 6], iptler: [3, 4, 5, 6], sure: '10 dk', tur: 'Oyun' },
    { id: 'sekiltanima', ad: '3D Şekil Tanıma', aciklama: 'Üç boyutlu şekilleri döndür, tanı ve eşleştir.', emoji: '🧊', k1: '#6366f1', k2: '#0ea5e9', siniflar: [4, 5, 6, 7], iptler: [4, 5, 6, 7], sure: '15 dk', tur: 'Oyun' },
    { id: 'cizim', ad: 'Dijital Çizim Tahtası', aciklama: 'Serbest çizim, renk ve şekil araçları.', emoji: '🎨', k1: '#ec4899', k2: '#f472b6', siniflar: [1, 2, 3, 4, 5, 6, 7], iptler: [2, 3, 4, 5, 6, 7], sure: '20 dk', tur: 'Atölye' },
    { id: 'bilgi', ad: 'Bilişim Bilgi Yarışması', aciklama: 'Sınıf içi takım yarışması; 20 soru, canlı skor.', emoji: '🏆', k1: '#eab308', k2: '#f97316', siniflar: [5, 6, 7], iptler: [5, 6, 7], sure: '25 dk', tur: 'Yarışma' }
  ];
  window.dqEtkinlikler = function () {
    return dqOku('dqt_etkinlikler', VARSAYILAN_ETKINLIKLER);
  };

  /* ---------- Demo öğrenciler ---------- */
  var VARSAYILAN_OGRENCILER = [
    { id: 'o1', ad: 'Elif Yılmaz', no: '101', sinif: 5, puan: 240 },
    { id: 'o2', ad: 'Mert Kaya', no: '102', sinif: 5, puan: 180 },
    { id: 'o3', ad: 'Zeynep Demir', no: '103', sinif: 6, puan: 310 },
    { id: 'o4', ad: 'Can Aydın', no: '104', sinif: 4, puan: 95 },
    { id: 'o5', ad: 'Ada Şahin', no: '105', sinif: 7, puan: 420 }
  ];
  window.dqOgrenciler = function () {
    return dqOku('dqt_ogrenciler', VARSAYILAN_OGRENCILER);
  };

  /* ---------- Aylık kodlar ---------- */
  window.dqKodlar = function () {
    var k = dqOku('dqt_kodlar', null);
    if (k) return k;
    k = {};
    window.DQ_SEVIYELER.forEach(function (s, i) {
      k[s.kod] = s.tur === 'sinif' ? String(1111 + (s.no - 1) * 111) : String(2222 + (s.no - 2) * 111);
    });
    dqYaz('dqt_kodlar', k);
    return k;
  };
  window.dqKodDogrula = function (seviyeKod, girilen) {
    return dqKodlar()[seviyeKod] === String(girilen).trim();
  };

  /* ---------- Öğrenci girişi ---------- */
  window.dqGiris = function () {
    var g = dqOku('dqt_giris', null);
    if (!g || !g.seviye) return null;
    if (!g.saat || Date.now() - g.saat > 6 * 3600 * 1000) return null;
    return g;
  };
  window.dqGirisYaz = function (seviye) {
    dqYaz('dqt_giris', { seviye: seviye, saat: Date.now() });
  };

  /* ---------- Küçük yardımcılar ---------- */
  window.dqKacis = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  window.dqTarih = function (iso) {
    if (!iso) return '—';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    try {
      return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) { return iso; }
  };
})();
