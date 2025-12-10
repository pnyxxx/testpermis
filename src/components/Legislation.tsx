export function Legislation() {
    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-4xl mx-auto px-6">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Législation du permis à points</h1>

                <div className="prose prose-blue max-w-none bg-white p-8 rounded-lg shadow-sm">
                    <h3>Le permis à points</h3>
                    <p>
                        Instauré en 1992, le permis à points est un outil pédagogique destiné à responsabiliser les conducteurs.
                        Le capital initial est de 12 points (6 points pour le permis probatoire).
                    </p>

                    <h3>Perte de points</h3>
                    <p>
                        Les points sont retirés automatiquement en cas d'infraction au Code de la route.
                        Le nombre de points retirés dépend de la gravité de l'infraction.
                    </p>

                    <h3>Récupération automatique</h3>
                    <p>
                        Si vous ne commettez pas de nouvelle infraction, vous récupérez vos points automatiquement après un certain délai :
                    </p>
                    <ul>
                        <li>6 mois pour le retrait d'un seul point</li>
                        <li>2 ans pour les infractions de classe 1, 2 ou 3</li>
                        <li>3 ans pour les délits et infractions de classe 4 ou 5</li>
                        <li>10 ans si des points ont été retirés mais que le capital n'a jamais été reconstitué intégralement</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
