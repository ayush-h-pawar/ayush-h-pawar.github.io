(() => {
  const input = document.querySelector('#resume-file');
  const button = document.querySelector('#prepare');
  const status = document.querySelector('#message');
  let ready = null;
  input.addEventListener('change', async () => {
    ready = null; button.disabled = true;
    const file = input.files[0];
    if (!file) return;
    if (!/\.pdf$/i.test(file.name) || file.size > 10 * 1024 * 1024 || file.size === 0) {
      status.textContent = 'Choose a PDF under 10 MB.'; return;
    }
    const signature = new TextDecoder().decode(await file.slice(0, 5).arrayBuffer());
    if (input.files[0] !== file) return;
    if (signature !== '%PDF-') { status.textContent = 'This file does not appear to be a PDF.'; return; }
    ready = file; button.disabled = false;
    status.textContent = 'Ready. Download the correctly named copy, then upload it using step 2.';
  });
  button.addEventListener('click', () => {
    if (!ready) return;
    const url = URL.createObjectURL(ready), link = document.createElement('a');
    link.href = url; link.download = 'Ayush-Pawar-Resume.pdf'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    status.textContent = 'PDF prepared—not published yet. Continue with the GitHub upload in step 2.';
  });
})();
