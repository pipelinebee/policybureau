"use server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribeToNewsletter(
  email: string
): Promise<{ ok: boolean; error?: string }> {
  const trimmed = email.trim();
  if (!EMAIL_PATTERN.test(trimmed)) {
    return { ok: false, error: "Enter a valid email address." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  const fromEmail = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !audienceId || !fromEmail) {
    console.error("Newsletter subscription misconfigured: missing Resend env vars.");
    return { ok: false, error: "Something went wrong. Try again later." };
  }

  try {
    const contactRes = await fetch(
      `https://api.resend.com/audiences/${audienceId}/contacts`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: trimmed, unsubscribed: false }),
      }
    );

    if (!contactRes.ok) {
      console.error("Resend contact creation failed:", contactRes.status, await contactRes.text());
      return { ok: false, error: "Something went wrong. Try again later." };
    }

    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `The Policy Bureau <${fromEmail}>`,
        to: trimmed,
        subject: "You're on the list",
        html:
          "<p>Thanks for signing up for The Policy Bureau's weekly briefing.</p>" +
          "<p>You'll get a once-a-week email summarizing what moved in Congress, " +
          "federal agencies, and the White House.</p>",
      }),
    });

    if (!emailRes.ok) {
      // Contact was still saved even if the confirmation email failed to send.
      console.error("Resend confirmation email failed:", emailRes.status, await emailRes.text());
    }

    return { ok: true };
  } catch (err) {
    console.error("Newsletter subscription failed:", err);
    return { ok: false, error: "Something went wrong. Try again later." };
  }
}
