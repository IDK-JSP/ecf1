const API_URL = "http://localhost:3000";

export async function postData(
  path: string,
  data: unknown,
  token = true,
  successMessage = "Succès",
) {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        }),
      },
      body: JSON.stringify(data),
    });

    const body = await res.json();

    if (!res.ok)
      return { success: false as const, message: body.message as string };
    return { success: true as const, message: successMessage, data: body };
  } catch (e) {
    return { success: false as const, message: (e as Error).message };
  }
}
