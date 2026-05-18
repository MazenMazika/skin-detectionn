// Rate limiting
let submitAttempts = 0;
const MAX_SUBMIT_ATTEMPTS = 3;

// Toggle password visibility
document.getElementById('eye1').addEventListener('click', () => toggleEye('newPassword', 'eye1'));
document.getElementById('eye2').addEventListener('click', () => toggleEye('confirmPassword', 'eye2'));

function toggleEye(inputId, eyeId) {
  const input = document.getElementById(inputId);
  const eye = document.getElementById(eyeId);
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  eye.classList.toggle('fa-eye', !isHidden);
  eye.classList.toggle('fa-eye-slash', isHidden);
}

// Reset form
const resetForm = document.getElementById('resetForm');
resetForm.addEventListener('submit', resetPassword);

async function resetPassword(event) {
  event.preventDefault();
  if (submitAttempts >= MAX_SUBMIT_ATTEMPTS) {
    await AppAlert.fire({ title: 'Too many attempts', message: 'Please try again later.' });
    return;
  }
  const newPassword = document.getElementById('newPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  if (!newPassword || !confirmPassword) {
    await AppAlert.fire({ title: 'Missing data', message: 'Please fill in both fields.' });
    return;
  }
  if (newPassword !== confirmPassword) {
    await AppAlert.fire({ title: 'Password mismatch', message: 'Passwords do not match.' });
    return;
  }
  if (newPassword.length < 8) {
    await AppAlert.fire({ title: 'Too short', message: 'Password must be at least 8 characters.' });
    return;
  }
  submitAttempts++;
  const email = localStorage.getItem('resetEmail');
  const code = localStorage.getItem('resetCode');
  const btn = resetForm.querySelector('button');
  btn.disabled = true;
  btn.innerText = 'Resetting...';
  try {
    const response = await fetch(`${window.AppConfig.authBaseUrl}/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code, new_password: newPassword })
    });
    if (!response.ok) throw new Error('Reset service error');
    const data = await response.json();
    if (data.success) {
      localStorage.removeItem('resetEmail');
      localStorage.removeItem('resetCode');
      await AppAlert.fire({ title: 'Password reset!', message: 'Your password has been changed successfully.' });
      window.location.href = '/Login/PR.html';
    } else {
      await AppAlert.fire({ title: 'Reset failed', message: data.detail || 'Please try again.' });
    }
  } catch (error) {
    await AppAlert.fire({ title: 'Backend not connected', message: 'Reset Password API is not available yet.' });
  } finally {
    btn.disabled = false;
    btn.innerText = 'Reset Password';
  }
}
