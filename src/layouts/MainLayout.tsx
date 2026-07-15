import type { PropsWithChildren } from "react";
import "./MainLayout.css";

/** Shared page frame that keeps all application content centered and consistently spaced. */
const MainLayout = ({ children }: PropsWithChildren) => <main className="app-shell">{children}</main>;

export default MainLayout;
