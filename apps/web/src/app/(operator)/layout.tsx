import { Providers } from "@/components/providers-root";
import messages from "@/i18n/en.json";

export default function OperatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers messages={messages} defaultTheme="light">
      <div className="ops-app min-h-screen text-[var(--text)]">
        <div className="min-h-screen bg-transparent">{children}</div>
      </div>
    </Providers>
  );
}
