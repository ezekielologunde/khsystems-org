import { ServicePageLayout } from "@/components/sections/service-page-layout";
import { getServiceBySlug, serviceMetadata } from "@/lib/content/services";

const service = getServiceBySlug("community-resource-linkages")!;

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePageLayout service={service} />;
}
