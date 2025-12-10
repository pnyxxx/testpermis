import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function Steps() {
    const steps = [
        {
            step: "Etape 1",
            title: "Sélection de votre stage",
            description: "Renseignez votre ville, la date, et choisissez le stage qui vous convient.",
        },
        {
            step: "Etape 2",
            title: "Paiement sécurisé",
            description: "Renseignez vos informations personnelles et payez (en une ou plusieurs fois) directement en ligne.",
        },
        {
            step: "Etape 3",
            title: "Récapitulatif et prise de contact",
            description: "Vous recevrez votre convocation. Il ne vous restera plus qu'à suivre le stage et récupérer vos points !",
        },
    ]

    return (
        <section className="py-20 px-6 bg-white relative">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <Button className="mb-6 bg-primary text-white hover:bg-primary/90 hover:scale-105 transition-transform duration-200">
                        Trouver mon stage !
                    </Button>
                    <h2 className="text-3xl font-bold text-gray-900">Comment récupérer vos points ?</h2>
                </div>

                <div className="relative">
                    {/* Progress Bar Background */}
                    <div className="absolute top-8 left-0 w-full h-2 bg-gray-100 rounded-full hidden md:block overflow-hidden">
                        <motion.div
                            className="h-full bg-primary/20"
                            initial={{ width: "0%" }}
                            whileInView={{ width: "100%" }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                        />
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                className="flex flex-col items-center text-center md:items-start md:text-left"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.3, duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <div className="mb-4 md:mb-8 flex flex-col items-center md:items-start w-full">
                                    <span className="text-sm font-medium text-gray-500 mb-2">{step.step}</span>
                                    {/* Dot on the timeline */}
                                    <motion.div
                                        className="w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm hidden md:block z-20 relative"
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        transition={{ delay: index * 0.3 + 0.2, type: "spring" }}
                                        viewport={{ once: true }}
                                    ></motion.div>
                                </div>

                                <Card className="w-full h-full border-gray-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-300">
                                    <CardHeader>
                                        <CardTitle className="text-xl font-bold text-gray-900">{step.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-gray-600">
                                            {step.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
