import { SubdomainPage } from '@/components/subdomain-page';
import { getSubdomainData } from '@/lib/subdomains';
import { createFileRoute, notFound } from '@tanstack/react-router'

export const Route = createFileRoute('/subdomain/$subdomain/')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const subdomain = params.subdomain;
    const subdomainData = await getSubdomainData({ data: subdomain });
    if (!subdomainData) {
      throw notFound();
    }
    return { subdomainData };
  },
})

function RouteComponent() {
  const { subdomainData } = Route.useLoaderData();
  return <SubdomainPage subdomainData={subdomainData} />;
}
