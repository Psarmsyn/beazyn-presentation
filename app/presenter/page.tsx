import type { Metadata } from "next";
import { PresenterView } from "@/components/shell/PresenterView";

export const metadata: Metadata = { title: "Presenter · KeyMobile pitch" };

export default function Page() {
  return <PresenterView />;
}
