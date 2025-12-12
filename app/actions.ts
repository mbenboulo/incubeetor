'use server'

export async function sendContactEmail(prevState: any, formData: FormData) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const name = formData.get('name')
    const email = formData.get('email')
    const comments = formData.get('comments')

    // Basic validation
    if (!name || !email || !comments) {
        return { message: 'Please fill in all fields', success: false }
    }

    // TODO: Integrate actual email sending logic here (e.g. Nodemailer, Resend)
    // Example:
    // await transporter.sendMail({
    //   from: process.env.EMAIL_USER,
    //   to: 'mackleodebenboulo@gmail.com',
    //   subject: `New Contact from ${name}`,
    //   text: comments
    // })

    console.log(`
    --- EMAIL SIMULATION ---
    To: mackleodebenboulo@gmail.com
    From: ${email} (${name})
    Message: ${comments}
    ------------------------
  `)

    return { message: 'Message sent successfully!', success: true }
}
