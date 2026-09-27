export const dynamic = 'force-dynamic'
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, message, service } = await request.json();

    await resend.emails.send({
      from: 'EvolveD Canada <contact@evolvedcanada.ca>',
      to: process.env.CONTACT_EMAIL!,
      subject: `Nouveau message de ${name}`,
      html: `
        <h2>Nouveau contact via evolvedcanada.ca</h2>
        <p><strong>Nom :</strong> ${name}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Service souhaité :</strong> ${service || 'Non précisé'}</p>
        <p><strong>Message :</strong></p>
        <p>${message}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Erreur envoi email' }, { status: 500 });
  }
}