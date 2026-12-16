// api/patchData.tsx
import { toast } from "react-toastify";

const API_URL = "http://localhost:3000/api";

export async function patchData(path: string, data: unknown, token = true) {
  const res = await fetch(`${API_URL}${path}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(token && {
        Authorization: `Bearer ${JSON.parse(localStorage.getItem("user")!).token}`,
      }),
    },
    body: JSON.stringify(data),
  });

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    const messages: string[] = Array.isArray(body)
      ? body
      : [body?.message ?? "Une erreur est survenue"];
    messages.forEach((m) => toast.error(m));
    return { success: false as const, messages };
  }

  return { success: true as const, data: body };
}
