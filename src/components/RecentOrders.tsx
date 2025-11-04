import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import dishPasta from "@/assets/dish-pasta.jpg";
import dishSalmon from "@/assets/dish-salmon.jpg";
import dishDessert from "@/assets/dish-dessert.jpg";

interface Order {
  id: number;
  name: string;
  price: string;
  time: string;
  image: string;
}

const RecentOrders = () => {
  const orders: Order[] = [
    { 
      id: 1, 
      name: "Truffle Pasta", 
      price: "$28.00", 
      time: "25 mins ago",
      image: dishPasta
    },
    { 
      id: 2, 
      name: "Grilled Salmon", 
      price: "$35.00", 
      time: "1 hour ago",
      image: dishSalmon
    },
    { 
      id: 3, 
      name: "Chocolate Lava Cake", 
      price: "$12.00", 
      time: "2 hours ago",
      image: dishDessert
    },
  ];

  return (
    <section className="container py-16 px-4 md:px-8 bg-secondary/20">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-3">Recent Orders</h2>
        <p className="text-muted-foreground text-lg">Your latest culinary selections</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {orders.map((order) => (
          <Card key={order.id} className="overflow-hidden transition-all hover:shadow-lg bg-card/50 backdrop-blur">
            <div className="aspect-square overflow-hidden">
              <img 
                src={order.image} 
                alt={order.name}
                className="h-full w-full object-cover transition-transform hover:scale-105"
              />
            </div>
            <CardHeader className="pb-3">
              <CardTitle className="text-xl">{order.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">{order.price}</span>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {order.time}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default RecentOrders;
