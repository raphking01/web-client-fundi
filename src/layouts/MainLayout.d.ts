import type { Dispatch, ReactElement, ReactNode, SetStateAction } from "react";

interface MainLayoutProps {
  children: ReactNode;
  active: string;
  setActive: Dispatch<SetStateAction<string>>;
}

export default function MainLayout(props: MainLayoutProps): ReactElement;
