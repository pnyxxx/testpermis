import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export function Header() {
    return (
        <header className="flex items-center justify-between px-6 py-4 border-b bg-white sticky top-0 z-50">
            <div className="flex items-center gap-8">
                <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2 cursor-pointer">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">D</div>
                    <span>Dataustage</span>
                </Link>
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
                    <Link to="/comment-ca-marche" className="hover:text-primary transition-colors">Comment ça marche</Link>
                    <Link to="/legislation" className="hover:text-primary transition-colors">Législation</Link>
                    <Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link>
                    <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
                </nav>
            </div>
            <Link to="/search">
                <Button variant="default" className="bg-primary hover:bg-primary/90 text-white font-semibold">
                    Trouver mon Stage
                </Button>
            </Link>
        </header>
    )
}
