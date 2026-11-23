import { db } from "@/lib/db";
import ClientHome from "./ClientHome";

export const revalidate = 60; // Revalidate every minute

export default function Home() {
  const publishedData = db.getPublishedData();
  return <ClientHome data={publishedData} />;
}
