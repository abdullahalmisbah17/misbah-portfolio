
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

type Props = {
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
};

export default async function sendEmail({
  to,
  replyTo,
  subject,
  html,
  text,
}: Props) {
  try {
    const info = await transporter.sendMail({
      from: `"Misbah Portfolio" <${process.env.SMTP_FROM}>`,
      to,
      replyTo,
      subject,
      html,
      text,
    });

    return {
      status: true,
      messageId: info.messageId,
    };
  } catch (error) {
    console.error("Email sending failed:", error);

    return {
      status: false,
    };
  }
}
