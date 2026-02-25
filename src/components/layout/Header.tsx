import Link from "next/link";
import { Activity } from "lucide-react";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center max-w-5xl mx-auto px-4">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="flex bg-primary text-primary-foreground p-1.5 rounded-lg group-hover:bg-primary/90 transition-colors">
                        <Activity className="h-5 w-5" />
                    </div>
                    <span className="font-bold inline-block text-xl tracking-tight">AuditUz</span>
                </Link>
                <div className="flex flex-1 items-center justify-end">
                    <nav className="flex items-center gap-4">
                        <Link
                            href="/audit"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Yangi Audit
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}
