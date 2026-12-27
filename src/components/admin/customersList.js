import { createFilteredList } from "@/lib/filteredList";

export const CUSTOMERS_PATH = "/dashboard/admin/customers";

export const customersList = createFilteredList({ path: CUSTOMERS_PATH, apiPath: "/users" });
