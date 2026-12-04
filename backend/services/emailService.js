const { Resend } = require('resend');

let resendClient = null;
let cachedApiKey = null;

/**
 * Lazily instantiate and cache the Resend client only when RESEND_API_KEY is present.
 * Returns null if missing so callers can skip gracefully without crashing startup.
 */
function getResendClient() {
  const apiKey = typeof process.env.RESEND_API_KEY === 'string'
    ? process.env.RESEND_API_KEY.trim()
    : '';

  if (!apiKey) {
    console.warn('[EmailService] RESEND_API_KEY is not configured; email sending skipped.');
    return null;
  }

  if (!resendClient || cachedApiKey !== apiKey) {
    resendClient = new Resend(apiKey);
    cachedApiKey = apiKey;
  }

  return resendClient;
}

function getEmailConfig() {
  return {
    emailFrom: process.env.EMAIL_FROM || 'PureProtocol Store <orders@pureprotocols.com>',
    adminEmail: process.env.ADMIN_EMAIL || 'noungajoseph58@gmail.com',
    supportPhone: process.env.SUPPORT_PHONE || '+12622569873',
  };
}

/**
 * Escape HTML special characters for user-supplied strings interpolated into email HTML.
 */
function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatPaymentMethod(method) {
  const labels = {
    zelle: 'Zelle Transfer',
    cashapp: 'CashApp',
    crypto: 'Cryptocurrency (BTC / USDT)',
    'western-union': 'Western Union',
    'e-transfer': 'Interac E-Transfer',
    'bank-transfer': 'Bank / Wire Transfer',
  };
  const key = String(method || '').toLowerCase();
  return labels[key] || escapeHtml(method || 'Manual Payment');
}

function getPaymentInstructionsHtml(paymentMethod, orderId, total) {
  const methodLabel = formatPaymentMethod(paymentMethod);
  const formattedTotal = Number(total || 0).toFixed(2);
  const { adminEmail, supportPhone } = getEmailConfig();
  const safeOrderId = escapeHtml(orderId);

  const methodGuidance = {
    zelle: 'Please watch for our Zelle recipient tag/email from our billing desk or reply to this email with your Zelle confirmation.',
    cashapp: 'Our billing desk will send you our active $Cashtag shortly so you can complete your CashApp transfer.',
    crypto: 'Our specialist will reply with the verified BTC/USDT wallet address and QR code for your transfer.',
    'western-union': 'Our billing desk will reply with the receiver details required to complete your Western Union transfer.',
    'e-transfer': 'Our billing desk will reply with the Interac E-Transfer recipient email and security question details.',
    'bank-transfer': 'Our billing desk will send our bank wire / ACH routing details shortly.',
  };

  const specificNote =
    methodGuidance[String(paymentMethod || '').toLowerCase()] ||
    'A PureProtocol billing specialist will follow up promptly with your deposit instructions.';

  return `
    <div style="background-color:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:18px;margin:20px 0;">
      <h3 style="margin:0 0 8px 0;color:#166534;font-size:16px;">Payment Instructions — ${escapeHtml(methodLabel)}</h3>
      <p style="margin:0 0 10px 0;color:#1f2937;font-size:14px;line-height:1.6;">
        <strong>Order Reference:</strong> #${safeOrderId}<br />
        <strong>Amount Due:</strong> $${formattedTotal} USD<br />
        <strong>Selected Method:</strong> ${escapeHtml(methodLabel)}
      </p>
      <p style="margin:0;color:#374151;font-size:14px;line-height:1.6;">
        ${specificNote} For fastest processing, please include <strong>#${safeOrderId}</strong> in your payment memo, or reply directly to this email / contact support at <strong>${escapeHtml(supportPhone)}</strong> (${escapeHtml(adminEmail)}).
      </p>
    </div>
  `;
}

function wrapEmailLayout({ title, subtitle, bodyHtml }) {
  const { adminEmail, supportPhone } = getEmailConfig();

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${escapeHtml(title)}</title>
      </head>
      <body style="margin:0;padding:0;background-color:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f3f4f6;padding:28px 12px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.06);">
                <tr>
                  <td style="background-color:#2d7f78;padding:26px 32px;text-align:left;">
                    <p style="margin:0 0 4px 0;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:#ccfbf1;font-weight:700;">PureProtocol Store</p>
                    <h1 style="margin:0;font-size:22px;line-height:1.3;color:#ffffff;font-weight:700;">${escapeHtml(title)}</h1>
                    ${subtitle ? `<p style="margin:6px 0 0 0;font-size:14px;color:#e6fffa;">${escapeHtml(subtitle)}</p>` : ''}
                  </td>
                </tr>
                <tr>
                  <td style="padding:28px 32px;font-size:15px;line-height:1.6;color:#1f2937;">
                    ${bodyHtml}
                  </td>
                </tr>
                <tr>
                  <td style="background-color:#f9fafb;border-top:1px solid #e5e7eb;padding:18px 32px;font-size:12px;color:#6b7280;line-height:1.5;">
                    <strong style="color:#374151;">PureProtocol Customer Support</strong><br />
                    Email: ${escapeHtml(adminEmail)} &bull; Phone: ${escapeHtml(supportPhone)}<br />
                    Website: <a href="https://pureprotocols.com" style="color:#2d7f78;text-decoration:none;">https://pureprotocols.com</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

async function sendSingleEmail(payload) {
  const client = getResendClient();
  if (!client) {
    return { skipped: true, ok: false, id: null, reason: 'RESEND_API_KEY not configured' };
  }

  try {
    const { data, error } = await client.emails.send(payload);
    if (error) {
      console.error('[EmailService] Resend send error:', error);
      return { ok: false, id: null, error };
    }
    return { ok: true, id: data?.id || null, error: null };
  } catch (err) {
    console.error('[EmailService] Resend unexpected exception:', err);
    return { ok: false, id: null, error: err?.message || 'Unexpected email error' };
  }
}

/**
 * Send customer order confirmation + payment instructions and admin order alert.
 */
async function sendOrderEmails({ orderId, formData = {}, items = [], total = 0, paymentMethod = '' }) {
  const { emailFrom, adminEmail } = getEmailConfig();
  const safeOrderId = escapeHtml(orderId);
  const firstName = escapeHtml(formData.firstName || 'Customer');
  const lastName = escapeHtml(formData.lastName || '');
  const fullName = `${firstName}${lastName ? ` ${lastName}` : ''}`.trim();
  const customerEmail = String(formData.email || '').trim();
  const phone = escapeHtml(formData.phone || 'Not provided');
  const addressLine = escapeHtml(
    [formData.address, formData.city, formData.state, formData.zip].filter(Boolean).join(', ') || 'Not provided'
  );
  const notes = escapeHtml(formData.message || 'None');
  const formattedTotal = Number(total || 0).toFixed(2);
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );
  const formattedSubtotal = subtotal.toFixed(2);
  const methodLabel = formatPaymentMethod(paymentMethod);

  const itemRowsHtml = items
    .map((item) => {
      const qty = Number(item.quantity || 1);
      const lineTotal = (Number(item.price || 0) * qty).toFixed(2);
      return `
        <tr>
          <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;color:#111827;">${escapeHtml(item.name)}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;text-align:center;color:#4b5563;">${qty}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;text-align:right;font-weight:600;color:#111827;">$${lineTotal}</td>
        </tr>
      `;
    })
    .join('');

  const itemsTableHtml = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin:16px 0;font-size:14px;">
      <thead>
        <tr style="background-color:#f9fafb;border-bottom:2px solid #e5e7eb;">
          <th align="left" style="padding:10px 8px;color:#374151;">Product</th>
          <th align="center" style="padding:10px 8px;color:#374151;">Qty</th>
          <th align="right" style="padding:10px 8px;color:#374151;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${itemRowsHtml}
      </tbody>
      <tfoot>
        <tr>
          <td colspan="2" align="right" style="padding:10px 8px;color:#6b7280;">Subtotal:</td>
          <td align="right" style="padding:10px 8px;color:#111827;">$${formattedSubtotal}</td>
        </tr>
        <tr>
          <td colspan="2" align="right" style="padding:10px 8px;font-weight:700;color:#111827;border-top:1px solid #e5e7eb;">Total (incl. tax):</td>
          <td align="right" style="padding:10px 8px;font-weight:700;color:#2d7f78;font-size:16px;border-top:1px solid #e5e7eb;">$${formattedTotal}</td>
        </tr>
      </tfoot>
    </table>
  `;

  const shippingBlockHtml = `
    <div style="background-color:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:16px 0;font-size:14px;">
      <p style="margin:0 0 6px 0;"><strong>Customer:</strong> ${fullName}</p>
      <p style="margin:0 0 6px 0;"><strong>Email:</strong> ${escapeHtml(customerEmail)}</p>
      <p style="margin:0 0 6px 0;"><strong>Phone:</strong> ${phone}</p>
      <p style="margin:0 0 6px 0;"><strong>Shipping Address:</strong> ${addressLine}</p>
      <p style="margin:0;"><strong>Order Notes:</strong> ${notes}</p>
    </div>
  `;

  const customerHtml = wrapEmailLayout({
    title: `Order Request Received #${orderId}`,
    subtitle: 'Thank you for choosing PureProtocol Store',
    bodyHtml: `
      <p style="margin-top:0;">Hello ${firstName},</p>
      <p>Thank you for your order request. We have received the details for <strong>#${safeOrderId}</strong> and have notified our team.</p>
      <p><strong>No payment has been collected yet.</strong> We will contact you by email with the next steps for your selected payment method. Please wait for that follow-up before sending any payment.</p>
      <h3 style="margin:20px 0 8px 0;font-size:16px;color:#111827;">Order Summary</h3>
      ${itemsTableHtml}
      <h3 style="margin:20px 0 8px 0;font-size:16px;color:#111827;">Shipping Details</h3>
      ${shippingBlockHtml}
      <p style="margin-bottom:0;">Questions? Reply to this email and include your order reference. You can also visit <a href="https://pureprotocols.com/contact" style="color:#2d7f78;font-weight:600;">our contact page</a>.</p>
    `,
  });

  const adminHtml = wrapEmailLayout({
    title: `New Order #${orderId}`,
    subtitle: `${methodLabel} — $${formattedTotal} USD`,
    bodyHtml: `
      <p style="margin-top:0;">A new order has been placed on PureProtocol Store.</p>
      <p><strong>Payment Method:</strong> ${escapeHtml(methodLabel)}<br /><strong>Order Total:</strong> $${formattedTotal} USD</p>
      <p><strong>Action needed:</strong> Contact the customer to confirm the order and provide payment details. Payment has not been collected.</p>
      ${shippingBlockHtml}
      <h3 style="margin:20px 0 8px 0;font-size:16px;color:#111827;">Items Ordered</h3>
      ${itemsTableHtml}
    `,
  });

  const tasks = [];
  if (customerEmail) {
    tasks.push(
      sendSingleEmail({
        from: emailFrom,
        to: customerEmail,
        replyTo: adminEmail,
        subject: `We received your order request #${orderId} | PureProtocol Store`,
        html: customerHtml,
      })
    );
  } else {
    tasks.push(Promise.resolve({ skipped: true, ok: false, id: null, reason: 'Missing customer email' }));
  }

  tasks.push(
    sendSingleEmail({
      from: emailFrom,
      to: adminEmail,
      replyTo: customerEmail || adminEmail,
      subject: `New Order #${orderId} ($${formattedTotal}) — ${methodLabel}`,
      html: adminHtml,
    })
  );

  const [customer, admin] = await Promise.all(tasks);
  return { customer, admin };
}

/**
 * Send admin notification + customer auto-reply for Contact form submissions.
 */
async function sendContactEmails({ name, email, subject, message }) {
  const { emailFrom, adminEmail } = getEmailConfig();
  const safeName = escapeHtml(name);
  const safeEmail = String(email || '').trim();
  const safeSubject = escapeHtml(subject || 'General Inquiry');
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  const adminHtml = wrapEmailLayout({
    title: 'New Contact Inquiry',
    subtitle: subject || 'General Inquiry',
    bodyHtml: `
      <p style="margin-top:0;">You received a new message from the Contact page:</p>
      <div style="background-color:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:16px 0;font-size:14px;">
        <p style="margin:0 0 6px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin:0 0 6px 0;"><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
        <p style="margin:0;"><strong>Subject:</strong> ${safeSubject}</p>
      </div>
      <h3 style="margin:18px 0 8px 0;font-size:15px;color:#111827;">Message</h3>
      <div style="background-color:#ffffff;border:1px solid #e5e7eb;border-radius:10px;padding:16px;font-size:14px;color:#374151;">
        ${safeMessage}
      </div>
    `,
  });

  const customerHtml = wrapEmailLayout({
    title: 'We Received Your Message',
    subtitle: 'PureProtocol Customer Support',
    bodyHtml: `
      <p style="margin-top:0;">Hello ${safeName},</p>
      <p>Thank you for contacting PureProtocol Store regarding <strong>${safeSubject}</strong>. Our support team has received your inquiry and will reply within 24 hours.</p>
      <div style="background-color:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:16px 0;font-size:14px;color:#4b5563;">
        <strong>Your Message:</strong><br />
        ${safeMessage}
      </div>
      <p style="margin-bottom:0;">If your request is urgent, feel free to reply directly to this email.</p>
    `,
  });

  const [admin, customer] = await Promise.all([
    sendSingleEmail({
      from: emailFrom,
      to: adminEmail,
      replyTo: safeEmail || adminEmail,
      subject: `[Contact] ${subject || 'General Inquiry'} — from ${name}`,
      html: adminHtml,
    }),
    safeEmail
      ? sendSingleEmail({
          from: emailFrom,
          to: safeEmail,
          replyTo: adminEmail,
          subject: `We received your inquiry: ${subject || 'PureProtocol Support'}`,
          html: customerHtml,
        })
      : Promise.resolve({ skipped: true, ok: false, id: null, reason: 'Missing customer email' }),
  ]);

  return { admin, customer };
}

/**
 * Send admin notification + customer auto-reply for Product Detail question submissions.
 */
async function sendProductInquiryEmails({ productName, name, email, question }) {
  const { emailFrom, adminEmail } = getEmailConfig();
  const safeProduct = escapeHtml(productName);
  const safeName = escapeHtml(name);
  const safeEmail = String(email || '').trim();
  const safeQuestion = escapeHtml(question).replace(/\n/g, '<br />');

  const adminHtml = wrapEmailLayout({
    title: 'New Product Question',
    subtitle: productName,
    bodyHtml: `
      <p style="margin-top:0;">A customer asked a question about <strong>${safeProduct}</strong>:</p>
      <div style="background-color:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:16px 0;font-size:14px;">
        <p style="margin:0 0 6px 0;"><strong>Product:</strong> ${safeProduct}</p>
        <p style="margin:0 0 6px 0;"><strong>Customer:</strong> ${safeName}</p>
        <p style="margin:0;"><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
      </div>
      <h3 style="margin:18px 0 8px 0;font-size:15px;color:#111827;">Question</h3>
      <div style="background-color:#ffffff;border:1px solid #e5e7eb;border-radius:10px;padding:16px;font-size:14px;color:#374151;">
        ${safeQuestion}
      </div>
    `,
  });

  const customerHtml = wrapEmailLayout({
    title: 'Product Inquiry Received',
    subtitle: productName,
    bodyHtml: `
      <p style="margin-top:0;">Hello ${safeName},</p>
      <p>Thank you for your question about <strong>${safeProduct}</strong>. Our specialist team will get back to you shortly.</p>
      <div style="background-color:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:16px 0;font-size:14px;color:#4b5563;">
        <strong>Your Question:</strong><br />
        ${safeQuestion}
      </div>
      <p style="margin-bottom:0;">Best regards,<br />The PureProtocol Team</p>
    `,
  });

  const [admin, customer] = await Promise.all([
    sendSingleEmail({
      from: emailFrom,
      to: adminEmail,
      replyTo: safeEmail || adminEmail,
      subject: `[Product Question] ${productName} — from ${name}`,
      html: adminHtml,
    }),
    safeEmail
      ? sendSingleEmail({
          from: emailFrom,
          to: safeEmail,
          replyTo: adminEmail,
          subject: `Your question about ${productName} — PureProtocol`,
          html: customerHtml,
        })
      : Promise.resolve({ skipped: true, ok: false, id: null, reason: 'Missing customer email' }),
  ]);

  return { admin, customer };
}

/**
 * Send a welcome email after a user creates an account.
 */
async function sendWelcomeEmail({ firstName, lastName, email }) {
  const { emailFrom, adminEmail } = getEmailConfig();
  const safeFirst = escapeHtml(firstName || 'there');
  const safeFullName = escapeHtml([firstName, lastName].filter(Boolean).join(' ') || 'Member');
  const safeEmail = String(email || '').trim();

  if (!safeEmail) {
    return { skipped: true, ok: false, id: null, reason: 'Missing recipient email' };
  }

  const html = wrapEmailLayout({
    title: 'Welcome to PureProtocol Store',
    subtitle: `Your account is ready, ${safeFullName}`,
    bodyHtml: `
      <p style="margin-top:0;">Hello ${safeFirst},</p>
      <p>Welcome to <strong>PureProtocol Store</strong>! Your account has been created, making checkout faster and letting you view saved products and past orders anytime.</p>
      <div style="margin:24px 0;">
        <a href="https://pureprotocols.com/all-pills" style="display:inline-block;background-color:#2d7f78;color:#ffffff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:8px;margin-right:10px;">Browse Products</a>
        <a href="https://pureprotocols.com/track-order" style="display:inline-block;background-color:#f3f4f6;color:#111827;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:8px;border:1px solid #d1d5db;">Track an Order</a>
      </div>
      <p style="margin-bottom:0;">Need help? Visit our <a href="https://pureprotocols.com/contact" style="color:#2d7f78;font-weight:600;">Support Page</a> or reply directly to this email.</p>
    `,
  });

  return sendSingleEmail({
    from: emailFrom,
    to: safeEmail,
    replyTo: adminEmail,
    subject: 'Welcome to PureProtocol Store!',
    html,
  });
}

module.exports = {
  sendOrderEmails,
  sendContactEmails,
  sendProductInquiryEmails,
  sendWelcomeEmail,
};
