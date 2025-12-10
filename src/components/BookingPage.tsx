import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, MapPin } from "lucide-react"

export function BookingPage() {
    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <div className="bg-white border-b py-8 mb-8">
                <div className="max-w-6xl mx-auto px-6 text-center relative">
                    <Button variant="ghost" className="absolute left-6 top-1/2 -translate-y-1/2 gap-2 text-gray-600">
                        <ArrowLeft className="h-4 w-4" />
                        Retour à la liste des stages
                    </Button>
                    <h1 className="text-3xl font-bold text-gray-900">Réservez votre stage</h1>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
                {/* Reservation Summary */}
                <div className="md:col-span-1">
                    <Card className="bg-[#FDFBF7] border-none shadow-sm sticky top-24">
                        <CardHeader className="bg-[#F5F1E8] rounded-t-lg pb-6">
                            <CardTitle className="text-center text-xl">Votre réservation</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            <div className="text-center">
                                <span className="text-4xl font-bold text-gray-900">247€</span>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-bold mb-1">Lieu</h3>
                                    <p className="text-sm text-gray-600">1 et 3 rue des Moulins de Garance</p>
                                    <p className="text-sm text-gray-600">59000, LILLE</p>
                                </div>

                                <div>
                                    <h3 className="font-bold mb-1">Dates</h3>
                                    <p className="text-sm text-gray-600">Du 12/12/2025 au 13/12/2025</p>
                                </div>

                                <div>
                                    <h3 className="font-bold mb-1">Horaires</h3>
                                    <p className="text-sm text-gray-600">Jour 1 : 8:15-12:30 et 13:30-16:30</p>
                                    <p className="text-sm text-gray-600">Jour 2 : 8:30-12:30 et 13:30-16:30</p>
                                </div>

                                <div>
                                    <h3 className="font-bold mb-1">Agrément</h3>
                                    <p className="text-sm text-gray-600">R1305900280</p>
                                </div>

                                <div>
                                    <h3 className="font-bold mb-1">Numéro ANTS</h3>
                                    <p className="text-sm text-gray-600">25R130590028000072</p>
                                </div>

                                <div>
                                    <h3 className="font-bold mb-1">Partenaire</h3>
                                    <p className="text-sm text-gray-600">ActiROUTE</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Booking Form */}
                <div className="md:col-span-2">
                    {/* Progress Steps */}
                    <div className="flex justify-between mb-8 text-sm font-medium text-gray-500 relative">
                        <div className="absolute top-full left-0 w-full h-2 bg-gray-200 rounded-full mt-2">
                            <div className="w-1/3 h-full bg-primary rounded-full"></div>
                        </div>
                        <span className="text-primary font-bold">Informations</span>
                        <span>Paiement sécurisé</span>
                        <span>Récapitulatif</span>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mt-8">
                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div className="space-y-2">
                                <Label>Civilité *</Label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Monsieur" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="mr">Monsieur</SelectItem>
                                        <SelectItem value="mme">Madame</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Nom *</Label>
                                <Input placeholder="Nom" className="bg-[#FDFBF7]" />
                            </div>

                            <div className="space-y-2">
                                <Label>Prénom *</Label>
                                <Input placeholder="Prénom" />
                            </div>

                            <div className="space-y-2">
                                <Label>Téléphone *</Label>
                                <Input placeholder="06 50 43 90 12" />
                            </div>
                        </div>

                        <div className="space-y-2 mb-6">
                            <Label>Votre Adresse *</Label>
                            <Input placeholder="Adresse complète" className="bg-[#FDFBF7]" />
                        </div>

                        <div className="space-y-2 mb-6">
                            <Label>Email *</Label>
                            <Input placeholder="exemple@email.fr" className="bg-[#FDFBF7]" />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            <div className="space-y-2">
                                <Label>Date de naissance *</Label>
                                <Input placeholder="JJ/MM/AAAA" />
                            </div>

                            <div className="space-y-2">
                                <Label>Ville de naissance *</Label>
                                <div className="relative">
                                    <Input placeholder="Rentrer une ville ou un CP" />
                                    <MapPin className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                                </div>
                            </div>
                        </div>

                        <div className="mb-8">
                            <button className="text-sm font-medium underline decoration-1 underline-offset-4">
                                Renseigner un code promo
                            </button>
                        </div>

                        <div className="space-y-4 mb-8">
                            <p className="text-xs text-gray-500">
                                Vos données sont utilisées par le Groupe Dataustage selon sa politique de confidentialité et transmises au partenaire organisme de formation pour vous fournir le service.
                            </p>

                            <div className="flex items-start space-x-2">
                                <Checkbox id="cgv" />
                                <label
                                    htmlFor="cgv"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    J'ai lu et j'accepte les <span className="font-bold underline">CGV</span> de notre organisme de formation partenaire (Actiroute) *
                                </label>
                            </div>

                            <div className="flex items-start space-x-2">
                                <Checkbox id="offers" />
                                <label
                                    htmlFor="offers"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    J'accepte de recevoir des offres commerciales de la part du Groupe Dataustage
                                </label>
                            </div>

                            <div className="flex items-start space-x-2">
                                <Checkbox id="partners" />
                                <label
                                    htmlFor="partners"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    J'accepte de recevoir des offres de la part des partenaires commerciaux du Groupe Dataustage
                                </label>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg">
                                Etape suivante
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
