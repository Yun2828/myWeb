import { redirect } from "next/navigation";

export default function CredentialsRoute() {
  redirect("/?section=credentials");
}
