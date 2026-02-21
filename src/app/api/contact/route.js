import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { name, email, subject, message } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "info.devaveglobal@gmail.com",
        pass: "hkoq wrwd xgxo chjg",
      },
    });

    const mailOptions = {
      from: "devaveglobal@gmail.com",
      to: "devaveglobal@gmail.com, mujeebumer751@gmail.com",
      subject: `Inquiry for Marco Antonio: ${subject}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #008bee;">New Strategic Inquiry for Marco Antonio</h2>
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin-top: 10px;">
            <p>${message}</p>
          </div>
          <p style="margin-top: 20px; font-size: 12px; color: #888;">Portfolio: marco.antonio@devaveglobal.com</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("SMTP Error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}
