import { useState } from "react";
import {
  Coffee,
  FileText,
  Shield,
  Heart,
  Users,
  Moon,
  BedDouble,
  Package,
  Briefcase,
  AlertCircle,
  Calendar,
} from "lucide-react";
import CoordinatorModal from "./CoordinatorModal"; // Reuse your existing modal component

const coordinatorInfo = {
  Pavan: { name: "U. Lithin Pavan Sai", rollNumber: "226Q1A4639", phone: "9290108844" },
  Uday: { name: "N. Uday Kumar", rollNumber: "226Q1A4229", phone: "9381705581" },
  Kalyan: { name: "P. Kalyan Nagu", rollNumber: "22B21A4531", phone: "6305030599" },
  Satwik: { name: "G. Sai Sathwik", rollNumber: "236Q1A4214", phone: "8367526296" },
  Babi: { name: "Janam Babi", rollNumber: "23B21A4357", phone: "8688588641" },
  NivasBobby: { name: "G. Nithin Nivas Bobby", rollNumber: "24B21A4414", phone: "9063792604" },
  Nithin: { name: "D. Nithin Reddy", rollNumber: "246Q1A4208", phone: "8186070326" },
  Charan: { name: "A. Charan Teja", rollNumber: "246Q1A4306", phone: "7780129512" },
  Harsha: { name: "A. Harshavardhan", rollNumber: "24B21A4256", phone: "9701368489" },
};

const duties = [
  {
    icon: Coffee,
    title: "Daily Duties",
    description: "Morning mess, breakfast serving, cafe duties, night mess, study hours, attendance, campus rounds",
    details: [
      "5:30 - 7:30 AM: Prepare breakfast for women & monitor cleanliness",
      "6:30 - 9:00 AM: Breakfast serving & refill items",
      "8:30 AM - 12:00 PM: Cafe duty",
      "12:00 - 5:00 PM: Lunch & afternoon cafe duties",
      "6:30 - 8:15 PM: Evening cafe and night mess serving",
      "7:30 - 9:00 PM: Night study hours monitoring",
      "11:30 PM - 12:00 AM: Campus rounds"
    ],
    coordinator: coordinatorInfo.Pavan
  },
  {
    icon: FileText,
    title: "Permissions & Holidays",
    description: "Coordinate student outings, obtain parental approval, maintain permission forms and records",
    details: [
      "Verify all outing requests",
      "Call parents to confirm permissions",
      "Collect signed forms and submit to warden",
      "Maintain proper record filing"
    ],
    coordinator: coordinatorInfo.Pavan
  },
  {
    icon: Shield,
    title: "Indiscipline Handling",
    description: "Monitor student behavior, report misbehavior, inform parents when necessary",
    details: [
      "Track student conduct during day and night",
      "Resolve roommate conflicts",
      "Report serious issues to hostel incharge or Dr. Ark",
      "Communicate to parents about violations or delays in fee"
    ],
    coordinator: coordinatorInfo.Uday
  },
  {
    icon: Heart,
    title: "Medical Emergencies",
    description: "Handle nighttime health issues, contact hostel incharge, warden, and doctors as needed",
    details: [
      "Provide immediate first aid if possible",
      "Intimate Pavan/Uday and hostel incharge",
      "Coordinate hospital visits and approvals",
      "Maintain updated medical kit"
    ],
    coordinator: coordinatorInfo.Uday
  },
  {
    icon: Users,
    title: "CRT Classes & Day Scholars",
    description: "Take attendance for CRT classes, ensure day scholars follow hostel protocols",
    details: [
      "Record attendance for each year block",
      "Ensure day scholars follow hostel rules",
      "Assist in any special event or accommodation needs"
    ],
    coordinator: coordinatorInfo.Kalyan
  },
  {
    icon: BedDouble,
    title: "Sanitation & Hygiene",
    description: "Monitor bed bug spraying, ensure floor and room sanitation standards",
    details: [
      "Coordinate spraying schedule",
      "Monitor cleanliness of rooms and floors",
      "Ensure mess and cafe hygiene compliance"
    ],
    coordinator: coordinatorInfo.Kalyan
  },
  {
    icon: Package,
    title: "Medical Kit Maintenance",
    description: "Assign coordinators with medical knowledge to maintain and update medical kits",
    details: [
      "Check expiry dates of medicines",
      "Replenish stocks as needed",
      "Assign Pavan, Satwik, and Harsha for oversight"
    ],
    coordinator: coordinatorInfo.Satwik
  },
  {
    icon: Briefcase,
    title: "Guest Accommodations",
    description: "Arrange lodging and meals for guests, ensure comfortable stay",
    details: [
      "Allocate rooms and beds",
      "Ensure meals are provided on time",
      "Monitor guest satisfaction and comfort"
    ],
    coordinator: coordinatorInfo.Charan
  },
  {
    icon: AlertCircle,
    title: "Inspections & Events",
    description: "Participate in inspections, rallies, and important college events",
    details: [
      "Prepare floors and mess for inspection",
      "Coordinate with college authorities",
      "Participate in rallies and college event preparations"
    ],
    coordinator: coordinatorInfo.Harsha
  },
  {
    icon: Moon,
    title: "Hackathon Night Duties",
    description: "Arrange overnight facilities, keep cafe open, assign coordinator coverage",
    details: [
      "Provide food and accommodation for students",
      "Assign coordinators for year-wise monitoring",
      "Keep cafe operational throughout the night",
      "Report any incidents to Pavan/Uday"
    ],
    coordinator: coordinatorInfo.Babi
  },
  {
    icon: Users,
    title: "Food Transport (NMR Absence)",
    description: "Main lead: Charan Teja. Coordinate women's food transport when NMR is absent",
    details: [
      "Charan Teja leads women's breakfast and dinner transport",
      "Other coordinators assist if Charan is absent",
      "Ensure no disruption in food service"
    ],
    coordinator: coordinatorInfo.Charan
  },
  {
    icon: Calendar,
    title: "Special Functions",
    description: "Teachers Day, Engineers Day - assist in packing snacks, gifts, and event reporting",
    details: [
      "Coordinate preparation of gifts/snacks",
      "Monitor event execution",
      "Document participation and report outcomes"
    ],
    coordinator: coordinatorInfo.Uday
  }
];


const DutiesSection = () => {
  const [selectedDuty, setSelectedDuty] = useState(null);

  const handleClick = (duty) => {
    setSelectedDuty(duty);
  };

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
        onClick={() => handleClick(duty)}
        className="group p-6 bg-card rounded-xl border border-border
                   hover:border-primary hover:shadow-[0_12px_30px_hsla(205,87%,45%,0.25)]
                   transform hover:-translate-y-1 hover:scale-105
                   transition-all duration-300 cursor-pointer animate-fade-in"
        style={{ animationDelay: `${index * 50}ms` }}
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/30 transition-colors flex-shrink-0">
            <Icon className="w-6 h-6 text-primary group-hover:animate-bounce" />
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


{selectedDuty && (
  <CoordinatorModal
    isOpen={!!selectedDuty}
    onClose={() => setSelectedDuty(null)}
    dutyTitle={selectedDuty.title}
    coordinator={{
      ...selectedDuty.coordinator,
      duties: selectedDuty.details,
    }}
  />
)}


      </div>
    </section>
  );
};

export default DutiesSection;
