function json(data, status = 200) {
  return Response.json(data, { status });
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, error: "Invalid JSON body" }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ success: false, error: "Invalid form submission" }, 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !phone || !message) {
    return json(
      { success: false, error: "Name, email, phone and message are required" },
      400,
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ success: false, error: "Enter a valid email address" }, 400);
  }

  const brevoApiKey = process.env.BREVO_API_KEY;
  const notificationFrom = process.env.CONTACT_NOTIFICATION_FROM;
  const notificationEmail =
    process.env.CONTACT_NOTIFICATION_EMAIL || "info@thedssolution.com";

  if (!brevoApiKey || !notificationFrom) {
    console.error(
      "Missing BREVO_API_KEY or CONTACT_NOTIFICATION_FROM environment variables",
    );
    return json(
      { success: false, error: "Email notifications are not configured" },
      503,
    );
  }

  const escapedMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
  const textContent = `A new message was sent from the website contact form.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;

  try {
    const emailResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": brevoApiKey,
        "Content-Type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: "Digital Solution Website",
          email: notificationFrom,
        },
        to: [{ email: notificationEmail }],
        replyTo: { email, name },
        subject: "New website contact form message",
        textContent,
        htmlContent: `<h2>New website contact form message</h2><p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Phone:</strong> ${escapeHtml(phone)}</p><p><strong>Message:</strong><br>${escapedMessage}</p>`,
      }),
    });

    if (!emailResponse.ok) {
      const responseText = await emailResponse.text();
      let detail = "";
      try {
        const responseBody = JSON.parse(responseText);
        if (typeof responseBody.message === "string") {
          detail = responseBody.message;
        } else if (typeof responseBody.code === "string") {
          detail = responseBody.code;
        }
      } catch {
        detail = "";
      }
      detail = detail.split(brevoApiKey).join("[redacted]").slice(0, 240);
      console.error(
        `Brevo API error ${emailResponse.status}${detail ? `: ${detail}` : ""}`,
      );
      return json(
        {
          success: false,
          error: `Brevo rejected the email request (HTTP ${emailResponse.status})${detail ? `: ${detail}` : ""}.`,
        },
        502,
      );
    }
  } catch (error) {
    console.error("Brevo notification request failed:", error);
    return json(
      {
        success: false,
        error: "Failed to send your message. Please try again.",
      },
      502,
    );
  }

  return json({ success: true });
}
