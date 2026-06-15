import React from "react";

export default function CustomersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="customers-layout">
      {/* Any specific wrappers for the customers section go here */}
      {children}
    </section>
  );
}