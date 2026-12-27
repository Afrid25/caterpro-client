import { RoleGate } from "@/components/auth/RoleGate";

export default function AdminLayout({ children }) {
  return <RoleGate role="admin">{children}</RoleGate>;
}
