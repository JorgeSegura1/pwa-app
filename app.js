function mostrarMensaje() {
  if (!navigator.onLine) {
    alert("No hay conexión. Estás en modo offline.");
    return;
  }
  alert("Hola, esta es una PWA!");
}

// Registrar el service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("service-worker.js")
    .then(() => console.log("Service worker registrado"))
    .catch((err) => console.log("Error:", err));
}

const offlineBanner = () => document.getElementById('offline-banner');

function updateOnlineStatus() {
  const banner = offlineBanner();
  if (!banner) return;
  if (!navigator.onLine) {
    banner.style.display = 'block';
    // opcional: pequeña alerta
    // alert('No hay conexión a internet. Estás en modo offline.');
  } else {
    banner.style.display = 'none';
  }
}

window.addEventListener('offline', updateOnlineStatus);
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('load', updateOnlineStatus);
