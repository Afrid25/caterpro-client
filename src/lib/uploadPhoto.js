import { apiFetch } from "./api";

/** Sends the file to Express, which checks and saves it. Gives the address of the saved photo. */
export async function uploadPhoto(file) {
  const { data } = await apiFetch("/users/me/images", { method: "POST", body: file });
  return data.url;
}
