// api/deleteData.tsx
import { toast } from "react-toastify";

const API_URL = "http://localhost:3000/api";

export async function deleteData(path: string, token = true) {
  const res = await fetch(`${API_URL}${path}`, {
    method: "DELETE",
    headers: token
      ? {
          Authorization: `Bearer ${JSON.parse(localStorage.getItem("user")!).token}`,
        }
      : {},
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
