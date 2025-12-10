import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-3xl mx-auto px-6">
                <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Foire aux questions</h1>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    <AccordionItem value="item-1" className="bg-white px-4 rounded-lg border">
                        <AccordionTrigger className="text-lg font-medium">Combien de points peut-on récupérer ?</AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                            Vous pouvez récupérer jusqu'à 4 points, dans la limite du plafond de votre permis (12 points pour un permis définitif).
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-2" className="bg-white px-4 rounded-lg border">
                        <AccordionTrigger className="text-lg font-medium">Quand récupère-t-on les points ?</AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                            Les points sont réattribués dès le lendemain de la fin du stage. Le traitement administratif peut prendre quelques semaines pour apparaître sur votre solde officiel.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-3" className="bg-white px-4 rounded-lg border">
                        <AccordionTrigger className="text-lg font-medium">Est-ce qu'il y a un examen à la fin ?</AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                            Non, il n'y a pas d'examen. La récupération de points est validée par votre présence assidue pendant les 2 jours de stage.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-4" className="bg-white px-4 rounded-lg border">
                        <AccordionTrigger className="text-lg font-medium">Puis-je faire un stage pendant une suspension de permis ?</AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                            Oui, vous pouvez effectuer un stage pendant une suspension de permis pour récupérer des points, à condition que votre permis ne soit pas invalidé (solde nul) ou annulé.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
    )
}
