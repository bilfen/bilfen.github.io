/* ============================================================
   BİLFEN DİGİQUEST — ORTAK BETİK
   Tema, bildirim, sunucu (Supabase) ve yerel kayıt yardımcıları.
   Giriş kodları ve etkinlik listesi sunucudan gelir.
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
    { id: 'algoritma', ad: 'Algoritma Macerası', aciklama: 'Adım adım düşünme ve sıralama becerisi.', emoji: '🧭', k1: '#2563eb', k2: '#06b6d4', siniflar: [3, 4, 5, 6, 7], iptler: [3, 4, 5, 6, 7], sure: '20 dk', tur: 'Etkinlik' },
    { id: 'klavye', ad: 'Klavye Kahramanı', aciklama: 'Doğru parmak kullanımıyla hızlı yazma yarışı.', emoji: '⌨️', k1: '#7c3aed', k2: '#ec4899', siniflar: [2, 3, 4, 5, 6, 7], iptler: [2, 3, 4, 5, 6, 7], sure: '15 dk', tur: 'Etkinlik' },
    { id: 'vatandaslik', ad: 'Dijital Vatandaşlık', aciklama: 'Güvenli internet, gizlilik ve nezaket senaryoları.', emoji: '🛡️', k1: '#0ea5e9', k2: '#2563eb', siniflar: [4, 5, 6, 7], iptler: [4, 5, 6, 7], sure: '25 dk', tur: 'Ders' },
    { id: 'yapayzeka', ad: 'Yapay Zekâ Atölyesi', aciklama: 'Yapay zekâ nedir, nasıl öğrenir? Küçük deneyler.', emoji: '🤖', k1: '#8b5cf6', k2: '#6366f1', siniflar: [5, 6, 7], iptler: [5, 6, 7], sure: '30 dk', tur: 'Atölye' },
    { id: 'kodblok', ad: 'Kod Blokları', aciklama: 'Blok tabanlı kodlama ile ilk programını yaz.', emoji: '🧩', k1: '#22c55e', k2: '#06b6d4', siniflar: [2, 3, 4, 5], iptler: [2, 3, 4, 5], sure: '20 dk', tur: 'Etkinlik' },
    { id: 'eslestirme', ad: 'Donanım Eşleştirme', aciklama: 'Giriş, çıkış ve işlem birimlerini eşleştir.', emoji: '🖥️', k1: '#f97316', k2: '#facc15', siniflar: [3, 4, 5, 6], iptler: [3, 4, 5, 6], sure: '10 dk', tur: 'Etkinlik' },
    { id: 'sekiltanima', ad: '3D Şekil Tanıma', aciklama: 'Üç boyutlu şekilleri döndür, tanı ve eşleştir.', emoji: '🧊', k1: '#6366f1', k2: '#0ea5e9', siniflar: [4, 5, 6, 7], iptler: [4, 5, 6, 7], sure: '15 dk', tur: 'Etkinlik' },
    { id: 'cizim', ad: 'Dijital Çizim Tahtası', aciklama: 'Serbest çizim, renk ve şekil araçları.', emoji: '🎨', k1: '#ec4899', k2: '#f472b6', siniflar: [1, 2, 3, 4, 5, 6, 7], iptler: [2, 3, 4, 5, 6, 7], sure: '20 dk', tur: 'Atölye' },
    { id: 'bilgi', ad: 'Bilişim Bilgi Yarışması', aciklama: 'Sınıf içi takım yarışması; 20 soru, canlı skor.', emoji: '🏆', k1: '#eab308', k2: '#f97316', siniflar: [5, 6, 7], iptler: [5, 6, 7], sure: '25 dk', tur: 'Yarışma' }
  ];
  window.dqEtkinlikler = function () {
    return dqOku('dqt_etkinlikler', VARSAYILAN_ETKINLIKLER);
  };

  /* ---------- Sunucudaki gerçek etkinlikler ---------- */
  /* Onaylı etkinlikler; her kartın kendi ekran görüntüsü (gorsel) vardır. */
  function dqEtkinlikCevir(o) {
    var sv = [];
    try { sv = JSON.parse(o.seviyeler || '[]'); } catch (e) {}
    var siniflar = [], iptler = [], arac = false;
    sv.forEach(function (t) {
      if (t === 'arac') arac = true;
      else if (t.charAt(0) === 's') siniflar.push(parseInt(t.slice(1), 10));
      else if (t.charAt(0) === 'i') iptler.push(parseInt(t.slice(1), 10));
    });
    siniflar.sort(function (a, b) { return a - b; });
    iptler.sort(function (a, b) { return a - b; });
    return {
      id: o.id, ad: o.ad, aciklama: o.konu || 'Etkinlik',
      emoji: '🧩', k1: '#2563eb', k2: '#7c3aed',
      siniflar: siniflar, iptler: iptler, arac: arac,
      sure: '', tur: 'Etkinlik', gorsel: o.gorsel || '',
      tip: o.tip || 'dosya', durum: o.durum || 'onaylandi',
      onayTarihi: o.onay_tarihi || '',
      ogretmenAd: o.ogretmen_ad || '', gonderimTarihi: o.olusturma_tarihi || ''
    };
  }

  function dqEtkinlikOku(sorgu, secim) {
    var adres = 'https://jewprgeyenpkqyzylnbe.supabase.co/rest/v1/ozel_etkinlik'
      + '?select=' + secim + '&' + sorgu;
    return fetch(adres, {
      headers: { apikey: 'sb_publishable_DxfFgfFN8Dn6kThzinZhoQ_h-ovMzA8', Authorization: 'Bearer sb_publishable_DxfFgfFN8Dn6kThzinZhoQ_h-ovMzA8' }
    }).then(function (r) {
      if (!r.ok) throw new Error('Sunucu hatası (' + r.status + ')');
      return r.json();
    }).then(function (liste) {
      return (liste || []).map(dqEtkinlikCevir);
    });
  }

  /* Yalnızca onaylı etkinlikler (öğrenci havuzu) */
  window.dqEtkinlikleriGetir = function () {
    var secim = 'id,ad,konu,seviyeler,tip,gorsel,onay_tarihi,acilis,kapanis';
    return dqEtkinlikOku('durum=eq.onaylandi&order=onay_tarihi.desc&limit=300', secim);
  };

  /* Havuzdaki tüm kayıtlar: onaylı ve onay bekleyen (öğretmen paneli) */
  window.dqEtkinliklerTumu = function () {
    var secim = 'id,ad,konu,seviyeler,tip,gorsel,durum,onay_tarihi,acilis,kapanis,ogretmen_ad,olusturma_tarihi';
    return dqEtkinlikOku('durum=in.(onaylandi,bekliyor)&order=onay_tarihi.desc.nullslast&limit=500', secim)
      .catch(function () {
        return dqEtkinlikOku('durum=in.(onaylandi,bekliyor)&order=id.desc&limit=500', secim);
      });
  };

  /* Etkinliğin çalışır içeriğini getir (başlatma için) */
  window.dqEtkinlikIcerik = function (id) {
    var adres = 'https://jewprgeyenpkqyzylnbe.supabase.co/rest/v1/ozel_etkinlik'
      + '?select=id,tip,icerik,ad&id=eq.' + encodeURIComponent(id) + '&limit=1';
    return fetch(adres, {
      headers: { apikey: 'sb_publishable_DxfFgfFN8Dn6kThzinZhoQ_h-ovMzA8', Authorization: 'Bearer sb_publishable_DxfFgfFN8Dn6kThzinZhoQ_h-ovMzA8' }
    }).then(function (r) {
      if (!r.ok) throw new Error('Sunucu hatası (' + r.status + ')');
      return r.json();
    }).then(function (l) { return (l && l[0]) || null; });
  };

  /* Tek bir etkinliğin ham kaydını getir (düzenleme için) */
  window.dqEtkinlikRawGetir = function (id) {
    var adres = 'https://jewprgeyenpkqyzylnbe.supabase.co/rest/v1/ozel_etkinlik'
      + '?select=*&id=eq.' + encodeURIComponent(id) + '&limit=1';
    return fetch(adres, {
      headers: { apikey: 'sb_publishable_DxfFgfFN8Dn6kThzinZhoQ_h-ovMzA8', Authorization: 'Bearer sb_publishable_DxfFgfFN8Dn6kThzinZhoQ_h-ovMzA8' }
    }).then(function (r) {
      if (!r.ok) throw new Error('Sunucu hatası (' + r.status + ')');
      return r.json();
    }).then(function (l) { return (l && l[0]) || null; });
  };

  /* Etkinliği güncelle (admin) */
  window.dqEtkinlikGuncelle = function (id, yama) {
    var adres = 'https://jewprgeyenpkqyzylnbe.supabase.co/rest/v1/ozel_etkinlik?id=eq.' + encodeURIComponent(id);
    return fetch(adres, {
      method: 'PATCH',
      headers: {
        apikey: 'sb_publishable_DxfFgfFN8Dn6kThzinZhoQ_h-ovMzA8',
        Authorization: 'Bearer sb_publishable_DxfFgfFN8Dn6kThzinZhoQ_h-ovMzA8',
        'Content-Type': 'application/json',
        Prefer: 'return=representation'
      },
      body: JSON.stringify(yama || {})
    }).then(function (r) {
      if (!r.ok) throw new Error('Sunucu hatası (' + r.status + ')');
      return r.json();
    });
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

  /* ---------- Sunucu (Supabase) ---------- */
  var SUNUCU = {
    url: 'https://jewprgeyenpkqyzylnbe.supabase.co',
    anon: 'sb_publishable_DxfFgfFN8Dn6kThzinZhoQ_h-ovMzA8'
  };
  window.dqRpc = function (fn, args) {
    return fetch(SUNUCU.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: SUNUCU.anon, Authorization: 'Bearer ' + SUNUCU.anon, 'Content-Type': 'application/json' },
      body: JSON.stringify(args || {})
    }).then(function (r) {
      return r.text().then(function (tx) { return { durum: r.status, metin: tx }; });
    }).then(function (x) {
      var j = null;
      try { j = JSON.parse(x.metin); } catch (e) {}
      if (x.durum >= 400 || (j && j.message && j.code)) {
        var h = new Error(String((j && (j.message || j.error_description)) || ('Hata: ' + x.durum)).replace(/"/g, ''));
        h.durum = x.durum;
        throw h;
      }
      return j !== null ? j : String(x.metin).replace(/"/g, '');
    });
  };

  /* ---------- Giriş kodları ----------
     Kodlar sabittir; her ay değişmez. Yalnız paneldeki "Kodları değiştir"
     düğmesi yeni kod üretir ve sunucudaki ayar kaydına yazar. */
  var KOD_VARSAYILAN = {
    s1: '5574', s2: '5958', s3: '4595', s4: '8343', s5: '2004', s6: '5038', s7: '1480',
    i2: '3423', i3: '2234', i4: '1837', i5: '7513', i6: '7526', i7: '2215'
  };
  var KOD_ANAHTAR = 'dqt_kodlar';

  window.dqGirisKodlari = function () {
    return fetch(SUNUCU.url + '/rest/v1/ayar?anahtar=eq.giris_kodlari&select=deger', {
      headers: { apikey: SUNUCU.anon, Authorization: 'Bearer ' + SUNUCU.anon }
    }).then(function (r) {
      if (!r.ok) throw new Error('Sunucu hatası (' + r.status + ')');
      return r.json();
    }).then(function (l) {
      var m = null;
      try { m = JSON.parse((l && l[0] && l[0].deger) || 'null'); } catch (e) {}
      if (!m || !m.s1) m = dqOku(KOD_ANAHTAR, KOD_VARSAYILAN);
      dqYaz(KOD_ANAHTAR, m);
      return m;
    }).catch(function () {
      return dqOku(KOD_ANAHTAR, KOD_VARSAYILAN);
    });
  };
  window.dqAylikKodlar = window.dqGirisKodlari;

  window.dqKodDogrula = function (seviyeKod, girilen) {
    return window.dqGirisKodlari().then(function (m) {
      var beklenen = m[seviyeKod];
      if (!beklenen) return { ok: false, mesaj: 'Bu seviye için kod tanımlı değil. Öğretmenine haber ver.' };
      if (String(girilen).trim() !== String(beklenen)) return { ok: false, mesaj: 'Kod hatalı. Öğretmeninden güncel kodu iste.' };
      return { ok: true };
    });
  };

  window.dqKodlariDegistir = function () {
    var yeni = {};
    Object.keys(KOD_VARSAYILAN).forEach(function (k) {
      yeni[k] = String(Math.floor(1000 + Math.random() * 9000));
    });
    return fetch(SUNUCU.url + '/rest/v1/ayar?on_conflict=anahtar', {
      method: 'POST',
      headers: {
        apikey: SUNUCU.anon, Authorization: 'Bearer ' + SUNUCU.anon,
        'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=representation'
      },
      body: JSON.stringify([{ anahtar: 'giris_kodlari', deger: JSON.stringify(yeni) }])
    }).then(function (r) {
      if (!r.ok) throw new Error('Sunucu hatası (' + r.status + ')');
      dqYaz(KOD_ANAHTAR, yeni);
      return yeni;
    });
  };
  window.dqKodlariYenile = window.dqKodlariDegistir;

  /* ---------- Öğretmen şifresi ---------- */
  /* Admin listesi yerelde tutulur; ana admin 'admin' (Ag2135) silinemez. */
  var PANEL_SIFRE_HASHLARI = [
    'b39cd8702df9e42b73643121c5ce5be132605ea7a0110914332a8d1ea5ea86fe'
  ];
  function dqSha256(metin) {
    if (!window.crypto || !window.crypto.subtle) return Promise.resolve('');
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(metin))).then(function (buf) {
      var b = new Uint8Array(buf), h = '', i;
      for (i = 0; i < b.length; i++) h += ('0' + b[i].toString(16)).slice(-2);
      return h;
    }).catch(function () { return ''; });
  }
  var VARSAYILAN_ADMINLER = [
    { kullanici: 'admin', hash: PANEL_SIFRE_HASHLARI[0], ana: true, eklenme: '' }
  ];
  window.dqAdminlar = function () {
    var l = dqOku('dqt_adminler', null);
    if (!Array.isArray(l) || !l.length) { l = VARSAYILAN_ADMINLER.slice(); dqYaz('dqt_adminler', l); }
    if (!l.some(function (a) { return a.kullanici === 'admin'; })) {
      l.unshift({ kullanici: 'admin', hash: PANEL_SIFRE_HASHLARI[0], ana: true, eklenme: '' });
      dqYaz('dqt_adminler', l);
    }
    return l;
  };
  window.dqAdminDogrula = function (kullanici, sifre) {
    return dqSha256(sifre).then(function (h) {
      var l = window.dqAdminlar();
      for (var i = 0; i < l.length; i++) {
        if (String(l[i].kullanici).toLowerCase() === String(kullanici).toLowerCase() && l[i].hash === h) return l[i];
      }
      return null;
    });
  };
  window.dqAdminEkle = function (kullanici, sifre) {
    return dqSha256(sifre).then(function (h) {
      if (!h) throw new Error('Hash üretilemedi.');
      var l = window.dqAdminlar();
      if (l.some(function (a) { return String(a.kullanici).toLowerCase() === String(kullanici).toLowerCase(); })) {
        throw new Error('Bu kullanıcı adı zaten var.');
      }
      l.push({ kullanici: kullanici, hash: h, ana: false, eklenme: new Date().toISOString() });
      dqYaz('dqt_adminler', l);
      return true;
    });
  };
  window.dqAdminSil = function (kullanici) {
    var l = window.dqAdminlar();
    var hedef = null;
    l.forEach(function (a) { if (a.kullanici === kullanici) hedef = a; });
    if (!hedef) throw new Error('Admin bulunamadı.');
    if (hedef.ana) throw new Error('Ana admin silinemez.');
    dqYaz('dqt_adminler', l.filter(function (a) { return a.kullanici !== kullanici; }));
    return true;
  };
  window.dqSifreDogrula = function (sifre) {
    if (!window.crypto || !window.crypto.subtle) return Promise.resolve(false);
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(sifre))).then(function (buf) {
      var b = new Uint8Array(buf), h = '', i;
      for (i = 0; i < b.length; i++) h += ('0' + b[i].toString(16)).slice(-2);
      return PANEL_SIFRE_HASHLARI.indexOf(h) !== -1;
    }).catch(function () { return false; });
  };

  /* ---------- Öğretmen oturumu ---------- */
  window.dqOturum = function () {
    var o = dqOku('dqt_oturum', null);
    if (!o || !o.saat || Date.now() - o.saat > 8 * 3600 * 1000) return null;
    return o;
  };
  window.dqOturumYaz = function (ad, kullanici, ana) {
    dqYaz('dqt_oturum', { ad: ad, kullanici: kullanici || ad, ana: !!ana, saat: Date.now() });
  };
  /* Oturumun ana admin olup olmadığını admin listesinden doğrula. */
  window.dqAnaAdminMi = function (kullanici) {
    if (!kullanici) return false;
    var l = window.dqAdminlar();
    for (var i = 0; i < l.length; i++) {
      if (l[i].ana && String(l[i].kullanici).toLowerCase() === String(kullanici).toLowerCase()) return true;
    }
    return false;
  };
  window.dqOturumSil = function () {
    try { localStorage.removeItem('dqt_oturum'); } catch (e) {}
  };

  /* ---------- Öğrenci girişi (kapıdan gelen) ---------- */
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
