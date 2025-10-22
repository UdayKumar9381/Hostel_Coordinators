import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Shield, Heart, Users, Moon, FileText, Sparkles, AlertCircle, Calendar, Coffee, BedDouble, Package, Briefcase } from "lucide-react";

const duties = [
  {
    icon: Coffee,
    title: "Daily Duties",
    description: "Morning mess, breakfast serving, cafe duties, night mess, study hours, attendance, campus rounds"
  },
  {
    icon: FileText,
    title: "Permissions & Holidays",
    description: "Coordinate student outings, obtain parental approval, maintain permission forms and records"
  },
  {
    icon: Shield,
    title: "Indiscipline Handling",
    description: "Monitor student behavior, report misbehavior, inform parents when necessary"
  },
  {
    icon: Heart,
    title: "Medical Emergencies",
    description: "Handle nighttime health issues, contact hostel incharge, warden, and doctors as needed"
  },
  {
    icon: Users,
    title: "CRT Classes & Day Scholars",
    description: "Take attendance for CRT classes, ensure day scholars follow hostel protocols"
  },
  {
    icon: BedDouble,
    title: "Sanitation & Hygiene",
    description: "Monitor bed bug spraying, ensure floor and room sanitation standards"
  },
  {
    icon: Package,
    title: "Medical Kit Maintenance",
    description: "Assign coordinators with medical knowledge to maintain and update medical kits"
  },
  {
    icon: Briefcase,
    title: "Guest Accommodations",
    description: "Arrange lodging and meals for guests, ensure comfortable stay"
  },
  {
    icon: AlertCircle,
    title: "Inspections & Events",
    description: "Participate in inspections, rallies, and important college events"
  },
  {
    icon: Moon,
    title: "Hackathon Night Duties",
    description: "Arrange overnight facilities, keep cafe open, assign coordinator coverage"
  },
  {
    icon: Users,
    title: "Food Transport (NMR Absence)",
    description: "Main lead: Charan Teja. Coordinate women's food transport when NMR is absent"
  },
  {
    icon: Calendar,
    title: "Special Functions",
    description: "Teachers Day, Engineers Day - assist in packing snacks, gifts, and event reporting"
  }
];

const DutiesSection = () => {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Major Responsibilities
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive duties and responsibilities of the coordination team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {duties.map((duty, index) => {
            const Icon = duty.icon;
            return (
              <div
                key={index}
                className="group p-6 bg-card rounded-xl border border-border hover:border-primary transition-all duration-300 hover:shadow-[0_8px_24px_hsla(205,87%,45%,0.15)] animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                      {duty.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {duty.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DutiesSection;
