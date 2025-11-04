import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-restaurant.jpg";

const Hero = () => {
  return (
    <section className="relative h-[600px] w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>
      
      <div className="container relative flex h-full items-center px-4 md:px-8">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Welcome to<br />
            <span className="text-primary">Twilling Tastes</span>
          </h1>
          <p className="text-xl text-muted-foreground md:text-2xl">
            Where fine dining meets cozy stays.<br />
            Taste the craft, feel the comfort.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="lg" className="text-base">
              Explore Menu
            </Button>
            <Button variant="secondary" size="lg" className="text-base">
              Book a Table
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
