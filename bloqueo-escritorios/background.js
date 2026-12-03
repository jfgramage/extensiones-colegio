const CONNECTOR_URL = "https://jfgramage.github.io/extensiones-colegio/bloqueo-escritorios/";

function asegurarConector() {
  chrome.tabs.query({ url: CONNECTOR_URL + "*" }, (tabs) => {
    if (tabs.length === 0) {
      chrome.tabs.create({ url: CONNECTOR_URL, active: false, pinned: true });
    }
  });
}

chrome.runtime.onInstalled.addListener(asegurarConector);
chrome.runtime.onStartup.addListener(asegurarConector);
// Si el alumno cierra la pestaña fijada, la vuelve a abrir cada 5 segundos
setInterval(asegurarConector, 5000);
