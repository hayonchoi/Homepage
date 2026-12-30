import { ButtonLink, PageHeader } from "@/components/site";

export default function NotFound() {
  return (
    <div>
      <PageHeader title="Page not found">This address does not match any page on our site.</PageHeader>
      <div className="wrap pb-28"><ButtonLink href="/">Go to the home page</ButtonLink></div>
    </div>
  );
}
