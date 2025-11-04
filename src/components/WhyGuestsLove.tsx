import { Card } from "@/components/ui/card";
import fineDining from "@/assets/fine-dining.jpg";
import drinksBar from "@/assets/drinks-bar.jpg";
import poolsideDining from "@/assets/poolside-dining.jpg";
import partyHall from "@/assets/party-hall.jpg";

interface Experience {
  id: number;
  title: string;
  description: string;
  image: string;
}

const WhyGuestsLove = () => {
  const experiences: Experience[] = [
    {
      id: 1,
      title: "Exquisite Cuisine",
      description: "Masterfully crafted dishes using the finest ingredients",
      image: fineDining
    },
    {
      id: 2,
      title: "Craft Cocktails",
      description: "Artisanal drinks mixed by expert bartenders",
      image: drinksBar
    },
    {
      id: 3,
      title: "Poolside Dining",
      description: "Dine under the stars in our luxurious outdoor setting",
      image: poolsideDining
    },
    {
      id: 4,
      title: "Event Spaces",
      description: "Elegant halls perfect for your special celebrations",
      image: partyHall
    },
  ];

  return (
    <section className="container py-16 px-4 md:px-8">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-3">Why Guests Love Us</h2>
        <p className="text-muted-foreground text-lg">Experience excellence in every detail</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {experiences.map((experience) => (
          <Card 
            key={experience.id} 
            className="group overflow-hidden transition-all hover:shadow-2xl bg-card/50 backdrop-blur cursor-pointer"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img 
                src={experience.image} 
                alt={experience.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {experience.title}
                </h3>
                <p className="text-muted-foreground">
                  {experience.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default WhyGuestsLove;
