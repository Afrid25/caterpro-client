import { RoleGate } from "@/components/auth/RoleGate";

export default function ManagerLayout({ children }) {
  return <RoleGate role="manager">{children}</RoleGate>;
}
