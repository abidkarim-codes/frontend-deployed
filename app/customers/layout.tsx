import SiteHeaderModern from "@/components/common/SiteHeaderModern";

export default function CustomersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeaderModern mode="light" />
      {children}
    </>
  );
}
