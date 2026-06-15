import SiteHeaderModern from "@/components/common/SiteHeaderModern";

export default function AboutLayout({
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
