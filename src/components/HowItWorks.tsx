import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function HowItWorks() {
    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Comment ça marche</h1>
                    <p className="text-xl text-gray-600">
                        Bienvenue sur notre page dédiée aux stages de récupération de points. Apprenez comment ces sessions peuvent vous aider à récupérer jusqu'à 4 points et à adopter des pratiques de conduite plus sûres et responsables.
                    </p>
                </div>

                <Card className="mb-12 border-none shadow-md">
                    <CardContent className="p-8">
                        <h2 className="text-2xl font-bold mb-6 text-primary">Sommaire</h2>
                        <ul className="space-y-2 text-gray-700">
                            <li><a href="#contexte" className="hover:text-primary hover:underline">Contexte</a></li>
                            <li><a href="#conditions" className="hover:text-primary hover:underline">Conditions de participation</a></li>
                            <li><a href="#programme" className="hover:text-primary hover:underline">Programme</a></li>
                            <li><a href="#deroule" className="hover:text-primary hover:underline">Déroulé</a></li>
                            <li><a href="#inscription" className="hover:text-primary hover:underline">Comment s'inscrire</a></li>
                        </ul>
                    </CardContent>
                </Card>

                <section id="contexte" className="mb-16">
                    <h2 className="text-3xl font-bold mb-6 text-gray-900">Contexte</h2>
                    <p className="text-gray-700 mb-6 leading-relaxed">
                        En France, plusieurs situations peuvent amener une personne à devoir suivre un stage de sensibilisation à la sécurité routière. Ces stages peuvent être effectués volontairement pour récupérer des points ou s’avérer obligatoires selon le contexte. Leur objectif : sensibiliser aux dangers de la route et encourager une conduite plus responsable.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-xl text-primary">Stage volontaire</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">Le stage volontaire de sensibilisation à la sécurité routière est un moyen efficace de récupérer des points sur votre permis. Si vous avez commis une ou plusieurs infractions ayant entraîné la perte de points, vous pouvez choisir de suivre ce stage pour non seulement de récupérer des points, mais aussi de prendre conscience des risques liés à la conduite.</p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-xl text-primary">Stage obligatoire (Permis probatoire)</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">Les jeunes conducteurs en période probatoire peuvent être obligés de suivre un stage de sensibilisation si leur solde de points est réduit à 3 points ou moins à la suite d'une infraction. Ce stage doit être effectué dans un délai de 4 mois après réception de la lettre 48N.</p>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                <Separator className="my-12" />

                <section id="conditions" className="mb-16">
                    <h2 className="text-3xl font-bold mb-6 text-gray-900">Conditions de participation</h2>
                    <p className="text-gray-700 mb-6">Ce stage est ouvert à tous ! Que ce soit pour récupérer des points afin d'éviter l'annulation de votre permis ou pour répondre à une obligation légale vous pouvez y participer.</p>

                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold mb-4">Prérequis</h3>
                        <ul className="space-y-4">
                            <li className="flex gap-3">
                                <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0"></div>
                                <p className="text-gray-600"><span className="font-semibold text-gray-900">Perte de points :</span> Vous devez avoir effectivement perdu des points sur votre permis.</p>
                            </li>
                            <li className="flex gap-3">
                                <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0"></div>
                                <p className="text-gray-600"><span className="font-semibold text-gray-900">Intervalle de temps :</span> Un seul stage de récupération par an (loi LOPPSI 2).</p>
                            </li>
                            <li className="flex gap-3">
                                <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0"></div>
                                <p className="text-gray-600"><span className="font-semibold text-gray-900">Validité du permis :</span> Votre permis doit être valide (ni annulé, ni suspendu).</p>
                            </li>
                        </ul>
                    </div>
                </section>

                <section id="programme" className="mb-16">
                    <h2 className="text-3xl font-bold mb-6 text-gray-900">Programme</h2>
                    <p className="text-gray-700 mb-6">Le stage dure 2 jours consécutifs (14 heures) et est animé par un formateur en sécurité routière et un psychologue.</p>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4 text-primary">Jour 1</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Accueil et présentation</li>
                                <li>• Données de sécurité routière</li>
                                <li>• Facteurs d'accidents</li>
                                <li>• Données psychophysiologiques</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-4 text-primary">Jour 2</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Analyse des infractions</li>
                                <li>• Prise de risque et limites</li>
                                <li>• Motivations au changement</li>
                                <li>• Stratégies pour éviter les risques</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <div className="text-center mt-12">
                    <Button size="lg" className="text-lg px-8">Trouver un stage</Button>
                </div>
            </div>
        </div>
    )
}
