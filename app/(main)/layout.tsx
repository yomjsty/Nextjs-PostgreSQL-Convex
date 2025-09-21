import { Navbar } from "@/components/navbar";

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="font-sans">
            <Navbar />
            {children}
        </div>
    );
}
