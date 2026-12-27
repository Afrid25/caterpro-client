import { RoleGate } from "@/components/auth/RoleGate";

export default function CustomerLayout({ children }) {
  return <RoleGate role="customer">{children}</RoleGate>;
}
