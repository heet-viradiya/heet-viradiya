import { ViewTransition } from "react";
import { HomeShowcase } from "@/components/home-showcase";

export default function HomePage() {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      default="none"
    >
      <HomeShowcase />
    </ViewTransition>
  );
}
