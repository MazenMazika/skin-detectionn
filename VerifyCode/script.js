// Rate limiting
let attempts = 0;
const MAX_ATTEMPTS = 3;

// Auto-jump between code boxes
const boxes = document.querySelectorAll('.code-box');
boxes.forEach((box, i) => {
  box.addEventListener('input', () => {
    if (box.value && i < boxes.length - 1) boxes[i + 1].focus();
  });
  box.addEventListener('keydown', e => {
    if (e.key === 'Backspace' && !box.value && i > 0) boxes[i - 1].focus();
  });
});

// Verify form
const verifyForm = document.getElementById('verifyForm');
verifyForm.addEventListener('submit', verifyCode);

async function verifyCode(event) {
  event.preventDefault();
  if (attempts >= MAX_ATTEMPTS) {
    sessionStorage.clear();
    localStorage.removeItem('resetEmail');
    localStorage.removeItem('resetCode');
    await AppAlert.fire({ title: 'Too many attempts', message: 'Please start over.' });
    window.location.href = '/Forgot/Frgt.html';
    return;
  }
  const code = Array.from(boxes).map(b => b.value).join('');
  if (code.length < 6) {
    await AppAlert.fire({ title: 'Code required', message: 'Please enter the full 6-digit code.' });
    return;
  }
  const email = localStorage.getItem('resetEmail');
  const btn = verifyForm.querySelector('button');
  btn.disabled = true;
  btn.innerText = 'Verifying...';
  try {
    const response = await fetch(`${window.AppConfig.authBaseUrl}/verify-reset-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code })
    });
    if (!response.ok) throw new Error('Verify service error');
    const data = await response.json();
    if (data.success) {
      localStorage.setItem('resetCode', code);
      window.location.href = '/ResetPassword/ResetPassword.html';
    } else {
      attempts++;
      const remaining = MAX_ATTEMPTS - attempts;
      if (remaining <= 0) {
        sessionStorage.clear();
        localStorage.removeItem('resetEmail');
        await AppAlert.fire({ title: 'Too many attempts', message: 'Please start over.' });
        window.location.href = '/Forgot/Frgt.html';
      } else {
        await AppAlert.fire({ title: 'Invalid code', message: `The code is incorrect. ${remaining} attempt(s) left.` });
      }
    }
  } catch (error) {
    attempts++;
    await AppAlert.fire({ title: 'Backend not connected', message: 'Verify API is not available yet.' });
  } finally {
    btn.disabled = false;
    btn.innerText = 'Verify';
  }
}

// Resend code
document.getElementById('resendBtn').addEventListener('click', async (e) => {
  e.preventDefault();
  const email = localStorage.getItem('resetEmail');
  if (!email) { window.location.href = '/Forgot/Frgt.html'; return; }
  try {
    await fetch(`${window.AppConfig.authBaseUrl}/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    await AppAlert.fire({ title: 'Code resent', message: 'A new code has been sent to your email.' });
  } catch {
    await AppAlert.fire({ title: 'Backend not connected', message: 'Resend API is not available yet.' });
  }
});
