"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "../style/header.scss";

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="header">
            <Link href="/" className="logo">
                <img src="/content/logo.png" alt="Dyrevelfærd" />
                <span>Foreningen for Dyrevelfærd</span>
            </Link>

            <nav className="navigation">
                <Link href="/" className={pathname === "/" ? "active" : ""}>
                    Hjem
                </Link>

                <Link href="/frivillig" className={pathname === "/frivillig" ? "active" : ""}>
                    Bliv frivillig
                </Link>

                <Link href="/dyr" className={pathname === "/dyr" ? "active" : ""}>
                    Adoptér et dyr
                </Link>
            </nav>
        </header>
    );
}
