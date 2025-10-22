import { useState } from "react";
import CoordinatorCard from "./CoordinatorCard";
import CoordinatorModal from "./CoordinatorModal";

const coordinators = {
  head: {
    name: "Pavan",
    rollNumber: "Roll Number TBD",
    phone: "+91 XXXXXXXXXX",
    duties: [
      "Overall supervision of D & E Block operations",
      "Final decision-making authority for all hostel matters",
      "Coordination with hostel wardens and administration",
      "Emergency response and crisis management",
      "Performance review of all coordinators",
      "Parent communication for serious matters"
    ]
  },
  coordinators: [
    {
      name: "Uday Kumar",
      rollNumber: "4th Year",
      phone: "+91 XXXXXXXXXX",
      duties: [
        "D-Block coordination and oversight",
        "Daily attendance management",
        "Morning mess and breakfast supervision",
        "Student discipline monitoring",
        "Permission form coordination"
      ]
    },
    {
      name: "Kalyan",
      rollNumber: "Roll Number TBD",
      phone: "+91 XXXXXXXXXX",
      duties: [
        "Night mess duties coordination",
        "Study hours supervision",
        "Campus security rounds",
        "Bed bug spraying oversight"
      ]
    },
    {
      name: "Satwik",
      rollNumber: "Roll Number TBD",
      phone: "+91 XXXXXXXXXX",
      duties: [
        "Cafe duties management",
        "Day scholar attendance",
        "CRT class coordination",
        "Guest accommodation arrangements"
      ]
    },
    {
      name: "Babi",
      rollNumber: "Roll Number TBD",
      phone: "+91 XXXXXXXXXX",
      duties: [
        "Medical kit maintenance",
        "Nighttime health emergency response",
        "Sanitation monitoring",
        "Health and safety protocols"
      ]
    },
    {
      name: "Nivas Bobby",
      rollNumber: "Roll Number TBD",
      phone: "+91 XXXXXXXXXX",
      duties: [
        "Inspection participation",
        "College event coordination",
        "Rally organization assistance",
        "Special event management"
      ]
    },
    {
      name: "Nithin",
      rollNumber: "Roll Number TBD",
      phone: "+91 XXXXXXXXXX",
      duties: [
        "Hackathon night shift coverage",
        "Late-night facilities management",
        "Student support during events",
        "Emergency contact during events"
      ]
    },
    {
      name: "Charan Teja",
      rollNumber: "Roll Number TBD",
      phone: "+91 XXXXXXXXXX",
      duties: [
        "Women's food transport (Main Lead)",
        "NMR absence coverage coordination",
        "Special transportation duties",
        "Inter-block coordination"
      ]
    },
    {
      name: "Harsha",
      rollNumber: "Roll Number TBD",
      phone: "+91 XXXXXXXXXX",
      duties: [
        "Function day assistance",
        "Teachers Day & Engineers Day coordination",
        "Gift and snack packing",
        "Event reporting and documentation"
      ]
    }
  ]
};

const CoordinatorHierarchy = () => {
  const [selectedCoordinator, setSelectedCoordinator] = useState<typeof coordinators.head | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (coordinator: typeof coordinators.head) => {
    setSelectedCoordinator(coordinator);
    setIsModalOpen(true);
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Coordinator Hierarchy
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Click on any coordinator to view their detailed responsibilities
        </p>

        {/* Head Coordinator */}
        <div className="flex justify-center mb-12">
          <div className="max-w-sm w-full">
            <CoordinatorCard
              {...coordinators.head}
              isHead={true}
              onClick={() => handleCardClick(coordinators.head)}
            />
          </div>
        </div>

        {/* Connecting Line */}
        <div className="flex justify-center mb-8">
          <div className="w-0.5 h-12 bg-gradient-to-b from-primary to-transparent" />
        </div>

        {/* Team Coordinators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coordinators.coordinators.map((coordinator, index) => (
            <CoordinatorCard
              key={index}
              {...coordinator}
              onClick={() => handleCardClick(coordinator)}
            />
          ))}
        </div>
      </div>

      <CoordinatorModal
        coordinator={selectedCoordinator}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default CoordinatorHierarchy;
