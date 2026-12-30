// The letter box: sends to the same place as Feedback in the app.
const form = document.querySelector('form.write'), said = form.querySelector('.said'), send = form.querySelector('.btn');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const words = form.message.value.trim();
  if (words.length < 3) {
    said.textContent = 'Please write a few words first.';
    return form.message.focus();
  }
  if (form.website.value) return; // Only a robot fills in the hidden box.
  const [url, key] = document.body.dataset.live.split(' ');
  send.disabled = true;
  said.textContent = 'Sending...';
  try {
    const r = await fetch(`${url}/rest/v1/rpc/send_feedback`, {
      method: 'POST', headers: { apikey: key, 'content-type': 'application/json' },
      body: JSON.stringify({ p_kind: form.kind.value, p_message: words, p_reply_to: form.email.value.trim() || null, p_app_version: 'website', p_lang: navigator.language }),
    });
    if (!r.ok) throw new Error(await r.text());
    form.reset();
    said.textContent = 'It has reached us. Thank you.';
  } catch {
    said.textContent = `That did not go through. Your words are still here. You can also send them to ${form.dataset.email}.`;
  }
  send.disabled = false;
});
