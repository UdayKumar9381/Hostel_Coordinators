import { Building2 } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-background via-secondary to-muted py-4 px-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between animate-fade-in">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-xl backdrop-blur-sm border border-primary/20">
            <Building2 className="w-8 h-8 text-primary animate-float" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Hostel Floor Coordinators
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              D & E Block
            </p>
          </div>
        </div>
        
        {/* Navigation Links */}
        <div className="flex items-center space-x-6 text-foreground/90">
          <a href="#home" className="text-sm md:text-base hover:text-primary transition-colors">Home</a>
          <a href="#team" className="text-sm md:text-base hover:text-primary transition-colors">Team</a>
          <a href="#contact" className="text-sm md:text-base hover:text-primary transition-colors">Contact</a>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-2xl -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-2xl -z-10" />
    </nav>
  );
};

export default Navbar;