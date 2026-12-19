import type { ReactNode } from "react";

export default function DocumentTitle({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <title>{title}</title>
      {children}
    </>
  );
}
