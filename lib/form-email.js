// Recipients are configured in the live EmailJS template.
async function send({ name, email, phone = '', subject, message }) {
  try {
    const { default: emailjs } = await import('@emailjs/browser');
    await emailjs.send('default_service', 'template_ab0walg', {
      from_name: name,
      from_email: email,
      name,
      full_name: name,
      user_name: name,
      email,
      phone,
      phone_number: phone,
      subject,
      message,
    }, { publicKey: 'naLKp2IhB7VYtA5St' });
    return 'sent';
  } catch (error) {
    console.error('EmailJS error:', error.status, error.text || error.message);
    return 'error';
  }
}

export function sendContactRequest(data) {
  const phone = data.get('phone') || '';
  return send({
    name: data.get('name'),
    email: data.get('email'),
    phone,
    subject: data.get('subject'),
    message: [phone && `Phone: ${phone}`, data.get('message'), '---', 'Source: WOWBookSwitch']
      .filter(Boolean).join('\n\n'),
  });
}

export function sendQuoteRequest(data, { path, files, years, discount, total }) {
  const phone = data.get('phone') || '';
  return send({
    name: data.get('name'),
    email: data.get('email'),
    phone,
    subject: 'Migration Quote Request',
    message: `Migration Quote Request:
Path: ${path}
Files: ${files}
Years of History: ${years}
Phone: ${phone}
Discount: ${discount > 0 ? `${Math.round(discount * 100)}% volume discount applied` : 'None'}
Total Price: ${total}

---
Source: WOWBookSwitch`,
  });
}
