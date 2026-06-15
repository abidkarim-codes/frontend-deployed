import SiteHeaderModern from "@/components/common/SiteHeaderModern";

export default function ServicesLayout({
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
