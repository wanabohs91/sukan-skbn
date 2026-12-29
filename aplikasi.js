// Kulit aplikasi: membuka Sistem Sukan SKBN dalam bingkai penuh. Tiada data sekolah disimpan di sini.
(function () {
  const SISTEM = 'https://script.google.com/a/macros/moe-dl.edu.my/s/AKfycbyQtp8KFmwH-P0oYM_gCdV3sqRbocvYSU1Zbo1J7xnqyapJ0bEp5WYMV8vWwasImoUE/exec?p=';
  const cari = id => document.getElementById(id), app = cari('app'), lapis = cari('lapis'), mesej = cari('mesej'), cuba = cari('cuba');
  let lambat;
  function mula() {
    clearTimeout(lambat);
    lapis.hidden = false;
    cuba.hidden = navigator.onLine;
    mesej.textContent = navigator.onLine ? 'Memuatkan…' : 'Tiada sambungan internet. Semak data atau Wi-Fi anda.';
    if (!navigator.onLine) return;
    lambat = setTimeout(() => { mesej.textContent = 'Sambungan perlahan. Sila tunggu, atau cuba semula.'; cuba.hidden = false; }, 12000);
    app.src = SISTEM + document.body.dataset.paparan;
  }
  app.addEventListener('load', () => { if (!app.src) return; clearTimeout(lambat); lapis.hidden = true; });
  cuba.addEventListener('click', mula);
  addEventListener('online', () => { if (!lapis.hidden) mula(); });
  mula();

  // Pemasangan
  const bar = cari('pasang'), teks = cari('pasangTeks'), ya = cari('pasangYa');
  const terpasang = matchMedia('(display-mode: standalone)').matches || navigator.standalone, ditutup = () => { try { return sessionStorage.getItem('tutupPasang'); } catch (e) { return null; } };
  let tawaran = null;
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); tawaran = e;
    if (terpasang || ditutup()) return;
    teks.textContent = 'Pasang ' + document.title + ' pada peranti ini'; ya.hidden = false; bar.hidden = false;
  });
  ya.addEventListener('click', async () => { if (!tawaran) return; tawaran.prompt(); await tawaran.userChoice; tawaran = null; bar.hidden = true; });
  addEventListener('appinstalled', () => { bar.hidden = true; });
  cari('pasangTutup').addEventListener('click', () => { bar.hidden = true; try { sessionStorage.setItem('tutupPasang', '1'); } catch (e) {} });
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) && !terpasang && !ditutup()) { teks.textContent = 'Untuk pasang: tekan Kongsi, kemudian Add to Home Screen'; bar.hidden = false; }

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('../sw.js').catch(() => {});
})();
