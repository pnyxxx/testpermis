import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Contact() {
    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-2xl mx-auto px-6">
                <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Contactez-nous</h1>

                <Card>
                    <CardHeader>
                        <CardTitle>Envoyez-nous un message</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Nom</label>
                                <Input placeholder="Votre nom" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Prénom</label>
                                <Input placeholder="Votre prénom" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input type="email" placeholder="votre@email.com" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Message</label>
                            <Textarea placeholder="Comment pouvons-nous vous aider ?" className="min-h-[150px]" />
                        </div>

                        <Button className="w-full">Envoyer le message</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
