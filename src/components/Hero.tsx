import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { Calendar as CalendarIcon, MapPin } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface HeroProps {
    onSearch?: () => void
}

export function Hero({ onSearch }: HeroProps) {
    const [date, setDate] = useState<Date>()

    return (
        <section className="py-20 px-6 text-center bg-gray-50/50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-10 left-10 w-32 h-32 opacity-10 hidden md:block">

            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10"
            >
                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 tracking-tight">
                    Trouvez un stage de récupération de points <br className="hidden md:block" /> près de chez vous
                </h1>
                <p className="text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
                    Retrouvez votre liberté de conduire en toute sécurité
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="max-w-4xl mx-auto bg-white p-4 rounded-xl shadow-xl flex flex-col md:flex-row gap-4 items-center border border-gray-100 relative z-20"
            >
                <div className="relative flex-1 w-full">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input placeholder="Saisir une ville ou un CP" className="pl-10 h-12 border-gray-200 text-base shadow-sm" />
                </div>

                <div className="w-px h-8 bg-gray-200 hidden md:block"></div>

                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                                "w-full md:w-[240px] h-12 justify-start text-left font-normal border-gray-200 text-base shadow-sm",
                                !date && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP", { locale: fr }) : <span>Date (optionnel)</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                            locale={fr}
                        />
                    </PopoverContent>
                </Popover>

                <Button onClick={onSearch} className="w-full md:w-auto h-12 px-8 bg-primary hover:bg-primary/90 text-lg font-semibold shadow-md transition-all hover:shadow-lg text-white hover:scale-105 active:scale-95 duration-200">
                    Lancer la recherche
                </Button>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-600"
            >
                <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">A</div>
                    <div className="w-6 h-6 rounded-full bg-gray-400 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">B</div>
                    <div className="w-6 h-6 rounded-full bg-gray-500 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">C</div>
                </div>
                <p><span className="font-bold text-gray-900">2 000 stages</span> disponibles dans les prochains jours !</p>
            </motion.div>
        </section>
    )
}
