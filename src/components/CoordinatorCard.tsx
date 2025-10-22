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
    "group relative cursor-pointer rounded-xl p-2.5 transition-all duration-300",
    "bg-card border-2 border-border hover:border-primary",
    "hover:shadow-[0_6px_18px_hsla(205,87%,45%,0.15)]",
    "hover:scale-105 hover:-translate-y-0.5",
    "animate-fade-in",
    isHead && "bg-gradient-to-br from-primary/10 to-accent/10 border-primary"
  )}
>
  <div className="flex flex-col items-center text-center space-y-1.5">
    {/* Header above name */}
    <p className="text-xs font-semibold text-primary uppercase mb-1 border-b border-primary/30 w-full">
      {isHead ? "Head Coordinator" : "Coordinator"}
    </p>

    {/* Icon */}
    <div className={cn(
      "p-2 rounded-full transition-colors",
      isHead ? "bg-primary/20" : "bg-muted group-hover:bg-primary/10"
    )}>
      <User className={cn(
        "w-6 h-6",
        isHead ? "text-primary" : "text-foreground group-hover:text-primary"
      )} />
    </div>

    {/* Name */}
    <h3 className={cn(
      "font-bold text-base mb-0.5",
      isHead && "text-primary"
    )}>
      {name}
    </h3>

    {/* Header below name */}
    {isHead && (
      <p className="text-[0.7rem] font-semibold text-accent mb-1 border-t border-accent/30 w-full">
        Hostel Incharge
      </p>
    )}

    {/* Roll number & phone */}
    <p className="text-xs text-muted-foreground">{rollNumber}</p>
    <div className="flex items-center justify-center gap-1.5 mt-1 text-xs text-muted-foreground">
      <Phone className="w-3.5 h-3.5" />
      <span>{phone}</span>
    </div>

    {/* Hover message */}
    <p className="text-[0.65rem] text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
      Click for details
    </p>
  </div>
</div>

  );
};

export default CoordinatorCard;
