async function forzarVentanaUnicaChrome() {
  const ventanas = await chrome.windows.getAll({ populate: true, windowTypes: ['normal'] });
  if (ventanas.length <= 1) return;

  const principal = ventanas[0];
  for (let i = 1; i < ventanas.length; i++) {
    const extra = ventanas[i];
    const tabIds = extra.tabs.map(t => t.id);
    if (tabIds.length > 0) {
      await chrome.tabs.move(tabIds, { windowId: principal.id, index: -1 });
    }
    await chrome.windows.remove(extra.id);
  }
  await chrome.windows.update(principal.id, { focused: true });
}

chrome.windows.onCreated.addListener(forzarVentanaUnicaChrome);
setInterval(forzarVentanaUnicaChrome, 1500);