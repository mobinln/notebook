import { cookies } from "next/headers";
import { verifyJwt } from "./jwt";

export async function authorize() {
  const cookiesStore = await cookies();
  const authHeader = cookiesStore.get("access-token")?.value;

  if (!authHeader) {
    return { authorized: false };
  }

  const isValid = verifyJwt(authHeader);
  if (!isValid) {
    return { authorized: false };
  }

  return { authorized: true };
}
