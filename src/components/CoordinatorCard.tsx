import { User, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

interface CoordinatorCardProps {
  name: string;
  rollNumber: string;
  phone: string;
  isHead?: boolean;
  onClick: () => void;
}

const CoordinatorCard = ({ name, rollNumber, phone, isHead, onClick }: CoordinatorCardProps) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative cursor-pointer rounded-xl p-6 transition-all duration-300",
        "bg-card border-2 border-border hover:border-primary",
        "hover:shadow-[0_8px_24px_hsla(205,87%,45%,0.15)]",
        "hover:scale-105 hover:-translate-y-1",
        "animate-fade-in",
        isHead && "bg-gradient-to-br from-primary/10 to-accent/10 border-primary"
      )}
    >
      <div className="flex flex-col items-center text-center space-y-3">
        <div className={cn(
          "p-3 rounded-full transition-colors",
          isHead ? "bg-primary/20" : "bg-muted group-hover:bg-primary/10"
        )}>
          <User className={cn(
            "w-8 h-8",
            isHead ? "text-primary" : "text-foreground group-hover:text-primary"
          )} />
        </div>
        
        <div>
          <h3 className={cn(
            "font-bold text-lg mb-1",
            isHead && "text-primary"
          )}>
            {name}
          </h3>
          
          {isHead && (
            <p className="text-xs font-semibold text-accent mb-2">
              Hostel Incharge & Head Coordinator
            </p>
          )}
          
          <p className="text-sm text-muted-foreground">
            {rollNumber}
          </p>
          
          <div className="flex items-center justify-center gap-2 mt-2 text-sm text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>{phone}</span>
          </div>
        </div>
        
        <p className="text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          Click for details
        </p>
      </div>
    </div>
  );
};

export default CoordinatorCard;
