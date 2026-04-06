import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Use an App Password, not your real Gmail password
  },
});

// ─── Generic send ─────────────────────────────────────────────────────────────
export const sendEmail = async ({ to, subject, html }) => {
  const mailOptions = {
    from: `"Drip Store" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  };
  return transporter.sendMail(mailOptions);
};

// ─── Order confirmation ───────────────────────────────────────────────────────
export const sendOrderConfirmation = async (order, user) => {
  const itemsHtml = order.orderItems
    .map(
      (item) => `
      <tr>
        <td style="padding:8px;border-bottom:1px solid #f0d6e8;">${item.name} (${item.size}, ${item.color})</td>
        <td style="padding:8px;border-bottom:1px solid #f0d6e8;text-align:center;">${item.quantity}</td>
        <td style="padding:8px;border-bottom:1px solid #f0d6e8;text-align:right;">₹${item.price}</td>
      </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #f0d6e8;">
      <div style="background:linear-gradient(135deg,#f9a8d4,#c084fc);padding:32px;text-align:center;">
        <h1 style="color:#fff;margin:0;font-size:28px;">Drip Store</h1>
        <p style="color:#fff;margin:8px 0 0;opacity:0.9;">Order Confirmed!</p>
      </div>
      <div style="padding:32px;">
        <p style="color:#4b5563;">Hi <strong>${user.name}</strong>,</p>
        <p style="color:#4b5563;">Your order <strong>#${order._id.toString().slice(-8).toUpperCase()}</strong> has been placed successfully.</p>

        <table style="width:100%;border-collapse:collapse;margin:24px 0;">
          <thead>
            <tr style="background:#fdf2f8;">
              <th style="padding:8px;text-align:left;color:#9d4edd;">Item</th>
              <th style="padding:8px;text-align:center;color:#9d4edd;">Qty</th>
              <th style="padding:8px;text-align:right;color:#9d4edd;">Price</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
          <tfoot>
            <tr>
              <td colspan="2" style="padding:8px;text-align:right;font-weight:bold;color:#1f2937;">Total:</td>
              <td style="padding:8px;text-align:right;font-weight:bold;color:#9d4edd;">₹${order.totalPrice}</td>
            </tr>
          </tfoot>
        </table>

        <p style="color:#6b7280;font-size:14px;">We'll send you another email when your order ships.</p>
        <p style="color:#6b7280;font-size:14px;">Thanks for shopping with Drip Store!</p>
      </div>
    </div>`;

  return sendEmail({
    to: user.email,
    subject: `Order Confirmed #${order._id.toString().slice(-8).toUpperCase()} — Drip Store`,
    html,
  });
};