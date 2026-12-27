import { MessagePage } from "@/components/shared/MessagePage";
import SiteLayout from "./(site)/layout";

export const metadata = { title: "Page not found | CaterPro" };

/** For every address that has no page. It sits outside the site layout, so it brings the header and footer. */
export default function NotFound() {
  return (
    <SiteLayout>
      <MessagePage title="We could not find this page">
        <p>The address may be wrong, or the page may have been removed.</p>
      </MessagePage>
    </SiteLayout>
  );
}
