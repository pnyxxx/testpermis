import { Link } from "react-router-dom"

export function Footer() {
    return (
        <footer className="bg-gray-50 py-12 px-6 border-t">
            <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-sm text-gray-600">
                <div>
                    <h3 className="font-bold text-gray-900 mb-4">Dataustage</h3>
                    <p>Récupérez vos points de permis simplement et rapidement.</p>
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 mb-4">A propos</h3>
                    <ul className="space-y-2">
                        <li><Link to="/comment-ca-marche" className="hover:text-primary">Qui sommes-nous ?</Link></li>
                        <li><a href="#" className="hover:text-primary">Nos partenaires</a></li>
                        <li><a href="#" className="hover:text-primary">Recrutement</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 mb-4">Aide</h3>
                    <ul className="space-y-2">
                        <li><Link to="/faq" className="hover:text-primary">FAQ</Link></li>
                        <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
                        <li><Link to="/legislation" className="hover:text-primary">Mentions légales</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 mb-4">Suivez-nous</h3>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs">FB</div>
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs">TW</div>
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs">IN</div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
