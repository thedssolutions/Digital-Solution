function json(data, status = 200) {
  return Response.json(data, { status });
}

export async function POST(request) {
  const apiKey = process.env.GHL_API_KEY;
  const locationId = process.env.GHL_LOCATION_ID;

  if (!apiKey || !locationId) {
    console.error(
      "Missing GHL_API_KEY or GHL_LOCATION_ID environment variables",
    );
    return json({ success: false, error: "Server misconfiguration" }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, error: "Invalid JSON body" }, 400);
  }
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email) {
    return json({ success: false, error: "Name and email are required" }, 400);
  }

  const [firstName, ...lastNameParts] = name.split(/\s+/);
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    Version: "2021-07-28",
  };

  let contactResponse;
  try {
    contactResponse = await fetch(
      "https://services.leadconnectorhq.com/contacts/upsert",
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          locationId,
          firstName,
          lastName: lastNameParts.join(" "),
          email,
          phone,
          tags: ["website-contact-form"],
        }),
      },
    );
  } catch (error) {
    console.error("GHL contact request failed:", error);
    return json(
      { success: false, error: "Failed to submit. Please try again." },
      500,
    );
  }

  if (!contactResponse.ok) {
    const detail = await contactResponse.text();
    console.error(`GHL API error ${contactResponse.status}:`, detail);
    return json(
      { success: false, error: "Failed to submit. Please try again." },
      contactResponse.status,
    );
  }

  const result = await contactResponse.json();
  const contactId = result.contact?.id;

  if (contactId && message) {
    const escapedMessage = message
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/\n/g, "<br>");
    try {
      const messageResponse = await fetch(
        "https://services.leadconnectorhq.com/conversations/messages",
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            type: "Email",
            contactId,
            direction: "inbound",
            status: "delivered",
            subject: "Website Contact Form Submission",
            html: `<p>${escapedMessage}</p>`,
            message,
          }),
        },
      );

      if (!messageResponse.ok) {
        console.error(
          `GHL conversation API error ${messageResponse.status}:`,
          await messageResponse.text(),
        );
      }
    } catch (error) {
      console.error("GHL conversation request failed:", error);
    }

    try {
      const noteResponse = await fetch(
        `https://services.leadconnectorhq.com/contacts/${encodeURIComponent(contactId)}/notes`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            body: `Message from web form:\n\n${message}`,
          }),
        },
      );

      if (!noteResponse.ok) {
        console.error(
          `GHL contact notes API error ${noteResponse.status}:`,
          await noteResponse.text(),
        );
      }
    } catch (error) {
      console.error("GHL contact note request failed:", error);
    }
  }

  return json({ success: true });
}
