import { Building2 } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary to-muted py-16 px-4">
      <div className="container mx-auto text-center animate-fade-in">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-primary/10 rounded-2xl backdrop-blur-sm border border-primary/20">
            <Building2 className="w-16 h-16 text-primary animate-float" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
          Hostel Floor Coordinators
        </h1>
        
        <p className="text-2xl md:text-3xl font-semibold text-foreground/90 mb-2">
          D & E Block
        </p>
        
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Dedicated team ensuring smooth hostel operations and student welfare
        </p>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default Hero;
