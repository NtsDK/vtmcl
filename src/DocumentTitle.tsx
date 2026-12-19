import { ReactNode, useEffect } from "react";

export default function DocumentTitle({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}): ReactNode {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return children;
}
