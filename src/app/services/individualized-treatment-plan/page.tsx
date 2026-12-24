import { ServicePageLayout } from "@/components/sections/service-page-layout";
import { getServiceBySlug, serviceMetadata } from "@/lib/content/services";

const service = getServiceBySlug("individualized-treatment-plan")!;

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePageLayout service={service} />;
}
