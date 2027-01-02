import { ViewTransition } from "react";

/** Moves into the element of the same name on the next page. */
export function Morph({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
