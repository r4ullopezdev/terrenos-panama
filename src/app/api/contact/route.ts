import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nombre, email, telefono, mensaje } = body;

    if (!nombre || !email || !telefono) {
      return NextResponse.json(
        { error: "Campos requeridos: nombre, email, telefono" },
        { status: 400 }
      );
    }

    // For now, log the submission. In production, integrate with:
    // - Email service (Resend, SendGrid, etc.)
    // - Google Sheets API
    // - CRM webhook
    console.log("=== NUEVA SOLICITUD ===");
    console.log(`Nombre: ${nombre}`);
    console.log(`Email: ${email}`);
    console.log(`Teléfono: ${telefono}`);
    console.log(`Mensaje: ${mensaje || "N/A"}`);
    console.log("=======================");

    // TODO: Send email to info@terrenosenpanama.com
    // Example with Resend:
    // await resend.emails.send({
    //   from: 'Terrenos en Panamá <noreply@terrenosenpanama.com>',
    //   to: 'info@terrenosenpanama.com',
    //   subject: `Nueva solicitud de ${nombre}`,
    //   html: `<h2>Nueva solicitud</h2>
    //          <p><strong>Nombre:</strong> ${nombre}</p>
    //          <p><strong>Email:</strong> ${email}</p>
    //          <p><strong>Teléfono:</strong> ${telefono}</p>
    //          <p><strong>Mensaje:</strong> ${mensaje || 'N/A'}</p>`,
    // });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Error procesando la solicitud" },
      { status: 500 }
    );
  }
}
