async function forzarVentanaUnicaTotal() {
  const ventanas = await chrome.windows.getAll({ populate: true });
  if (ventanas.length === 0) return;

  // Priorizar siempre una ventana normal como principal
  const principal = ventanas.find(v => v.type === 'normal') || ventanas[0];

  if (principal.state === 'minimized') {
    await chrome.windows.update(principal.id, { state: 'maximized', focused: true });
  }

  for (const v of ventanas) {
    if (v.id === principal.id) continue;

    if (v.type === 'normal' && v.tabs && v.tabs.length > 0) {
      const tabIds = v.tabs.map(t => t.id);
      await chrome.tabs.move(tabIds, { windowId: principal.id, index: -1 });
    }
    await chrome.windows.remove(v.id);
  }
}

chrome.windows.onCreated.addListener(forzarVentanaUnicaTotal);
setInterval(forzarVentanaUnicaTotal, 1500);
