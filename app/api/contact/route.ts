const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECIPIENT_EMAIL = "ermeilauldyb@gmail.com";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Le formulaire est invalide." },
      { status: 400 }
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("name" in body) ||
    !("email" in body) ||
    !("message" in body) ||
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.message !== "string"
  ) {
    return Response.json(
      { error: "Le formulaire est invalide." },
      { status: 400 }
    );
  }

  const cleaned = {
    name: body.name.trim(),
    email: body.email.trim(),
    message: body.message.trim(),
  };

  if (
    !cleaned.name ||
    cleaned.name.length > 100 ||
    !EMAIL_PATTERN.test(cleaned.email) ||
    cleaned.email.length > 254 ||
    !cleaned.message ||
    cleaned.message.length > 5000
  ) {
    return Response.json(
      { error: "Vérifie les champs et réessaie." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error(
      "Contact email is not configured: missing Resend environment variables."
    );
    return Response.json(
      { error: "L'envoi des messages n'est pas encore configuré." },
      { status: 503 }
    );
  }

  let response: Response;

  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [RECIPIENT_EMAIL],
        reply_to: cleaned.email,
        subject: `Nouveau message de ${cleaned.name}`,
        text: `Nom : ${cleaned.name}\nEmail : ${cleaned.email}\n\n${cleaned.message}`,
      }),
    });
  } catch (error) {
    console.error("Resend request failed:", error);
    return Response.json(
      { error: "Le service d'envoi est indisponible. Réessaie plus tard." },
      { status: 502 }
    );
  }

  if (!response.ok) {
    console.error("Resend rejected contact email with status:", response.status);
    return Response.json(
      { error: "Le message n'a pas pu être envoyé. Réessaie plus tard." },
      { status: 502 }
    );
  }

  return Response.json({ success: true });
}
