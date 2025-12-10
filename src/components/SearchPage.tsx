import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { Calendar as CalendarIcon, MapPin, Clock } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Link } from "react-router-dom"

export function SearchPage() {
    const [date, setDate] = useState<Date>()
    const [distance, setDistance] = useState([50])

    const results = [
        {
            price: 225,
            dateStart: "12/12/2025",
            dateEnd: "13/12/2025",
            location: "ECOLE DE CONDUITE PARISIENNE",
            address: "47 Rue Falguière, 75015, PARIS 15",
            distance: "2.8 km",
            time: "Dans 2 jours"
        },
        {
            price: 217,
            dateStart: "12/12/2025",
            dateEnd: "13/12/2025",
            location: "IBIS PARIS PORTE DE MONTREUIL",
            address: "2 Avenue du Professeur André Lemierre, 75020, PARIS 20",
            distance: "5.9 km",
            time: "Dans 2 jours"
        },
        {
            price: 274,
            dateStart: "12/12/2025",
            dateEnd: "13/12/2025",
            location: "IBIS BUDGET",
            address: "53-61 rue de la Commune de Paris, 93300, AUBERVILLIERS",
            distance: "6 km",
            time: "Dans 2 jours"
        }
    ]

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <div className="bg-white border-b py-8 mb-8">
                <div className="max-w-6xl mx-auto px-6">
                    <h1 className="text-3xl font-bold text-gray-900">Trouvez votre stage</h1>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="md:col-span-1 space-y-6">
                    <Card className="p-6 border-none shadow-sm bg-[#FDFBF7]">
                        <h2 className="font-bold text-lg mb-4">Chercher un stage</h2>

                        <div className="space-y-4">
                            <div className="relative">
                                <Input placeholder="Paris 01 - 75001" className="bg-white pl-10" />
                                <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            </div>

                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full justify-start text-left font-normal bg-white",
                                            !date && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {date ? format(date, "PPP", { locale: fr }) : <span>Date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={setDate}
                                        initialFocus
                                        locale={fr}
                                    />
                                </PopoverContent>
                            </Popover>

                            <div>
                                <div className="flex justify-between mb-2 text-sm font-medium">
                                    <span>Distance en km</span>
                                    <span>{distance}</span>
                                </div>
                                <Slider
                                    defaultValue={[50]}
                                    max={100}
                                    step={1}
                                    value={distance}
                                    onValueChange={setDistance}
                                    className="py-4"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium mb-2 block">Trier par</label>
                                <Select defaultValue="date">
                                    <SelectTrigger className="bg-white">
                                        <SelectValue placeholder="Trier par" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="date">Date la plus proche</SelectItem>
                                        <SelectItem value="price_asc">Prix croissant</SelectItem>
                                        <SelectItem value="distance">Distance</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                                Rechercher
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Results */}
                <div className="md:col-span-3">
                    <h2 className="text-2xl font-bold mb-6">313 stages proches de Paris</h2>

                    <div className="space-y-4">
                        {results.map((result, index) => (
                            <Card key={index} className="overflow-hidden hover:shadow-md transition-shadow">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row">
                                        <div className="p-6 flex flex-col justify-center items-center md:items-start min-w-[120px] border-b md:border-b-0 md:border-r border-gray-100">
                                            <span className="text-3xl font-bold text-gray-900">{result.price}€</span>
                                        </div>

                                        <div className="flex-1 p-6 grid md:grid-cols-3 gap-4 items-center">
                                            <div className="flex gap-3">
                                                <CalendarIcon className="h-5 w-5 text-gray-400 shrink-0" />
                                                <div className="text-sm">
                                                    <p className="font-medium">Du {result.dateStart}</p>
                                                    <p className="text-gray-500">au {result.dateEnd}</p>
                                                </div>
                                            </div>

                                            <div className="flex gap-3">
                                                <MapPin className="h-5 w-5 text-gray-400 shrink-0" />
                                                <div className="text-sm">
                                                    <p className="font-bold uppercase">{result.location}</p>
                                                    <p className="text-gray-600">{result.address}</p>
                                                </div>
                                            </div>

                                            <div className="flex flex-col items-end gap-2">
                                                <div className="flex items-center gap-2 text-sm font-medium">
                                                    <Clock className="h-4 w-4" />
                                                    {result.time} à {result.distance}
                                                </div>
                                                <Link to="/booking" className="w-full md:w-auto">
                                                    <Button className="bg-primary hover:bg-primary/90 text-white w-full">
                                                        Réserver
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
