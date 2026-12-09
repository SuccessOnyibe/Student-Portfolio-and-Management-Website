const inquiryForm = document.querySelector(".contact-form");
const submissionStatus = document.getElementById("submission-status");
const submitButton = inquiryForm.querySelector('button[type="submit"]');

inquiryForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  submitButton.disabled = true;
  submissionStatus.dataset.state = "pending";
  submissionStatus.textContent = "Sending your message…";

  try {
    const response = await fetch(inquiryForm.action, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(inquiryForm))),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) throw new Error("Submission failed");

    inquiryForm.reset();
    submissionStatus.dataset.state = "success";
    submissionStatus.textContent = "Your message was sent.";
  } catch {
    submissionStatus.dataset.state = "error";
    submissionStatus.textContent = "I couldn’t confirm delivery. Try again or use the email link under Contact details.";
  } finally {
    submitButton.disabled = false;
  }
});
