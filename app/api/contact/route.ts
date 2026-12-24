
import { createClient } from "@/lib/supabase/server";
import sendEmail from "@/lib/email/email";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    // Validate data types
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return Response.json(
        { status: false, message: "Invalid form data." },
        { status: 400 },
      );
    }

    // Clean data
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    const isValidEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    // Validate input
    if (
      !cleanName ||
      !isValidEmail ||
      !cleanSubject ||
      !cleanMessage ||
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanSubject.length > 200 ||
      cleanMessage.length > 5000
    ) {
      return Response.json(
        { status: false, message: "Please provide valid information." },
        { status: 400 },
      );
    }

    // 1. Save message to Supabase
    const supabase = await createClient();

    const { error: databaseError } = await supabase
      .from("contact_messages")
      .insert({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
      });

    if (databaseError) {
      console.error("Supabase contact insert error:", databaseError);

      return Response.json(
        { status: false, message: "Failed to save your message." },
        { status: 500 },
      );
    }

    // 2. Send email notification
    let notificationSent = false;

    const recipient = process.env.CONTACT_TO;

    if (
      recipient &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASSWORD &&
      process.env.SMTP_FROM &&
      process.env.SMTP_HOST &&
      process.env.SMTP_PORT
    ) {
      const safeName = escapeHtml(cleanName);
      const safeEmail = escapeHtml(cleanEmail);
      const safeSubject = escapeHtml(cleanSubject);
      const safeMessage = escapeHtml(cleanMessage).replace(/\n/g, "<br>");

      const emailResponse = await sendEmail({
        to: recipient,
        replyTo: cleanEmail,
        subject: `Portfolio Contact: ${cleanSubject}`,
        html: `
          <h2>New Portfolio Message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr />
          <p>${safeMessage}</p>
        `,
        text: `
Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}

Message:
${cleanMessage}
        `,
      });

      notificationSent = emailResponse.status;

      if (!notificationSent) {
        console.error("Message saved, but email notification failed.");
      }
    } else {
      console.error("Email service is not configured.");
    }

    // 3. Return success
    return Response.json({
      status: true,
      message: "Your message has been received successfully.",
      notificationSent,
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return Response.json(
      { status: false, message: "Something went wrong." },
      { status: 500 },
    );
  }
}
