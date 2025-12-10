import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { PointsIllustration } from "./Illustrations"

export function Features() {
    const features = [
        {
            title: "Récupération des points en deux jours",
            description: "Le stage dure 2 jours consécutifs, et vos 4 points sont réattribués sur votre permis de conduire dès le lendemain du stage.",
        },
        {
            title: "+ de 8000 stages dans toute la France",
            description: "Avec notre vaste réseau de partenaires, vous trouverez des stages dans plus de 450 villes à travers le pays.",
        },
        {
            title: "Un moyen de paiement sécurisé",
            description: "Paiement en une seule ou plusieurs fois avec confirmation de réservation immédiate.",
        },
    ]

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    }

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    }

    return (
        <section className="py-20 px-6 bg-white relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute right-0 top-20 w-40 h-40 opacity-5 hidden lg:block">
                <PointsIllustration />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4 text-gray-900">Vous avez besoin de récupérer des points ?</h2>
                    <p className="text-gray-600 max-w-3xl mx-auto">
                        Que vous ayez besoin de suivre un stage après avoir reçu une lettre 48N ou que vous souhaitiez simplement maintenir un solde de points optimal, nous avons le stage qu'il vous faut.
                    </p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-8"
                >
                    {features.map((feature, index) => (
                        <motion.div key={index} variants={item}>
                            <Card className="bg-blue-50/50 border-none shadow-none hover:bg-blue-50 transition-colors h-full hover:scale-105 duration-300 cursor-default">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold text-gray-900 mb-2">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
