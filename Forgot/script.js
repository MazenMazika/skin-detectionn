const forgotForm = document.getElementById("forgotForm");
forgotForm.addEventListener("submit", sendResetRequest);

async function sendResetRequest(event) {
  event.preventDefault();
  const email = forgotForm.querySelector('input[type="email"]').value.trim();
  if (!email) {
    await AppAlert.fire({ title: "Email required", message: "Please enter your email." });
    return;
  }
  const btn = forgotForm.querySelector("button");
  btn.disabled = true;
  btn.innerText = "Sending...";
  try {
    const response = await fetch(`${window.AppConfig.authBaseUrl}/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    if (!response.ok) throw new Error("Forgot password service error");
    const data = await response.json();
    if (data.success) {
      localStorage.setItem("resetEmail", email);
      window.location.href = "/skin-detection/VerifyCode/VerifyCode.html";
    } else {
      await AppAlert.fire({ title: "Request sent", message: "If this email exists, password reset instructions will be sent." });
    }
  } catch (error) {
    await AppAlert.fire({ title: "Backend not connected", message: "Forgot Password API is not available yet. The page is ready for backend integration." });
  } finally {
    btn.disabled = false;
    btn.innerText = "Continue";
  }
}
