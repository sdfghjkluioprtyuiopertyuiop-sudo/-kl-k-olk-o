import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AvailableTables from "@/components/AvailableTables";
import RecentOrders from "@/components/RecentOrders";
import WhyGuestsLove from "@/components/WhyGuestsLove";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <AvailableTables />
        <RecentOrders />
        <WhyGuestsLove />
      </main>
      <footer className="border-t border-border bg-secondary/20 py-8">
        <div className="container px-4 text-center text-muted-foreground">
          <p>© 2024 Twilling Tastes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
