import { useState } from "react";
import { Calendar, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface Table {
  id: number;
  number: string;
  capacity: number;
  status: "available" | "reserved";
}

const AvailableTables = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState("19:00");

  const tables: Table[] = [
    { id: 1, number: "T-01", capacity: 2, status: "available" },
    { id: 2, number: "T-02", capacity: 4, status: "available" },
    { id: 3, number: "T-03", capacity: 6, status: "reserved" },
    { id: 4, number: "T-04", capacity: 2, status: "available" },
    { id: 5, number: "T-05", capacity: 8, status: "reserved" },
    { id: 6, number: "T-06", capacity: 4, status: "available" },
  ];

  return (
    <section className="container py-16 px-4 md:px-8">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-3">Available Tables</h2>
        <p className="text-muted-foreground text-lg">Reserve your perfect spot</p>
      </div>

      {/* Filters */}
      <Card className="mb-8 bg-card/50 backdrop-blur">
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Date
              </label>
              <Input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Time
              </label>
              <Input 
                type="time" 
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Guests
              </label>
              <Input 
                type="number" 
                min="1" 
                max="10" 
                defaultValue="2"
                className="bg-background"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tables Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tables.map((table) => (
          <Card key={table.id} className="overflow-hidden transition-all hover:shadow-lg bg-card/50 backdrop-blur">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Table {table.number}</CardTitle>
                <Badge 
                  variant={table.status === "available" ? "default" : "secondary"}
                  className={table.status === "available" ? "bg-primary/20 text-primary" : ""}
                >
                  {table.status === "available" ? "Available" : "Reserved"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">Seats {table.capacity} guests</span>
                </div>
                <Button 
                  className="w-full" 
                  variant={table.status === "available" ? "default" : "secondary"}
                  disabled={table.status === "reserved"}
                >
                  {table.status === "available" ? "Reserve Now" : "Not Available"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default AvailableTables;
