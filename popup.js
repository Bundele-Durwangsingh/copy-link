document.getElementById('copyTabs').addEventListener('click', async () => {
  try {
    // Get the window where the popup was opened
    const currentWindow = await chrome.windows.getCurrent();

    // Get all tabs from that window only
    const tabs = await chrome.tabs.query({
      windowId: currentWindow.id
    });

    // Create list of URLs
    const urls = tabs
      .map(tab => tab.url)
      .filter(Boolean)
      .join('\n');

    // Copy to clipboard
    await navigator.clipboard.writeText(urls);

    document.getElementById('status').textContent =
      `${tabs.length} tab URLs copied!`;
  } catch (error) {
    console.error(error);
    document.getElementById('status').textContent =
      'Failed to copy URLs';
  }
});