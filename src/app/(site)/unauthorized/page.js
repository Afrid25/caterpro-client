import { NoticePage } from "@/components/auth/NoticePage";

export const metadata = { title: "No access | CaterPro" };

export default function UnauthorizedPage() {
  return (
    <NoticePage title="You do not have access to this page">
      This page is for another type of account.
    </NoticePage>
  );
}
