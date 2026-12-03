// Hält den Brevo-API-Schlüssel aktiv.
//
// Brevo-Schlüssel ohne Ablaufdatum verfallen nach 90 Tagen ohne Nutzung. Kommen über das
// Kontaktformular länger keine Anfragen, würde das Formular danach nicht mehr funktionieren.
// Diese Funktion fragt deshalb einmal pro Woche die Kontodaten ab (nur lesen, keine E-Mail).
// Benötigt am Schlüssel die Berechtigung "Konto: Lesen".

export default async () => {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error("BREVO_API_KEY fehlt");
    return new Response("not configured", { status: 500 });
  }
  const res = await fetch("https://api.brevo.com/v3/account", {
    headers: { "api-key": apiKey, accept: "application/json" },
  });
  if (!res.ok) {
    console.error(`Brevo keep-alive fehlgeschlagen: ${res.status} ${(await res.text()).slice(0, 200)}`);
    return new Response("brevo error", { status: 502 });
  }
  console.log("Brevo-Schlüssel aktiv");
  return new Response("ok");
};

export const config = { schedule: "@weekly" };
