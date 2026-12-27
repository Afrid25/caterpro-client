import { MessagePage } from "@/components/shared/MessagePage";

/** For a user whose account an admin has turned off. */
export function InactiveNotice() {
  return (
    <MessagePage title="Your account is not active">
      <p>An admin has turned this account off. Contact CaterPro if you think this is a mistake.</p>
    </MessagePage>
  );
}
