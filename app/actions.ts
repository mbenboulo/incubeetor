'use server'

import nodemailer from 'nodemailer'

export async function sendContactEmail(prevState: any, formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const comments = formData.get('comments') as string

  // Basic validation
  if (!name || !email || !comments) {
    return { message: 'Please fill in all fields', success: false }
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'mackleodebenboulo+incubeetor@gmail.com', // Target email from user request or previous context
      replyTo: email,
      subject: `New Incubeetor Inquiry: ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        
        Message:
        ${comments}
      `,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <br/>
        <p><strong>Message:</strong></p>
        <p>${comments.replace(/\n/g, '<br>')}</p>
      `
    })

    return { message: 'Message sent successfully!', success: true }
  } catch (error) {
    console.error('Email Error:', error)
    return { message: 'Failed to send message. Please try again later.', success: false }
  }
}
