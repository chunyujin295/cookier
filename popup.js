const btn = document.getElementById('copyBtn');
const status = document.getElementById('status');

btn.addEventListener('click', async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => document.cookie,
    });

    const cookies = results[0]?.result || '';

    await navigator.clipboard.writeText(cookies);

    status.textContent = cookies ? 'Copied!' : 'No cookies found';
    status.className = 'success';
  } catch (err) {
    status.textContent = 'Error: ' + err.message;
    status.className = 'error';
  }

  setTimeout(() => { status.textContent = ''; status.className = ''; }, 2000);
});
