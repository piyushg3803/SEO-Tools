import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const { name, email, subject, message } = await request.json();

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return Response.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    // Configure SMTP transporter with Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'goswamipiyush0308@gmail.com',
        pass: 'zahu icga jczy veoj',
      },
    });

    // Compose the email
    const mailOptions = {
      from: `"Toolmint Contact Form" <goswamipiyush0308@gmail.com>`,
      to: 'goswamipiyush0308@gmail.com',
      replyTo: email,
      subject: subject?.trim()
        ? `[Toolmint Contact] ${subject.trim()}`
        : `[Toolmint Contact] New message from ${name.trim()}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1a56db; color: #fff; padding: 24px 32px; border-radius: 12px 12px 0 0;">
            <h2 style="margin: 0; font-size: 18px;">New Contact Form Submission</h2>
            <p style="margin: 6px 0 0; opacity: 0.85; font-size: 13px;">Toolmint — toolmint.com</p>
          </div>
          <div style="background: #f8f9fb; padding: 28px 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; color: #6b7280; font-size: 13px; font-weight: 600; width: 100px; vertical-align: top;">Name</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 14px;">${name.trim()}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #6b7280; font-size: 13px; font-weight: 600; vertical-align: top;">Email</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 14px;">
                  <a href="mailto:${email.trim()}" style="color: #1a56db; text-decoration: none;">${email.trim()}</a>
                </td>
              </tr>
              ${subject?.trim() ? `
              <tr>
                <td style="padding: 10px 0; color: #6b7280; font-size: 13px; font-weight: 600; vertical-align: top;">Subject</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 14px;">${subject.trim()}</td>
              </tr>
              ` : ''}
              <tr>
                <td style="padding: 10px 0; color: #6b7280; font-size: 13px; font-weight: 600; vertical-align: top;">Message</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message.trim()}</td>
              </tr>
            </table>
            <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e5e7eb;">
              <p style="font-size: 12px; color: #9ca3af; margin: 0;">
                This email was sent from the Toolmint contact form. Reply directly to respond to the sender.
              </p>
            </div>
          </div>
        </div>
      `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return Response.json({ success: true, message: 'Message sent successfully.' });
  } catch (error) {
    console.error('Contact form error:', error);
    return Response.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
