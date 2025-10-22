import { useState } from "react";
import CoordinatorCard from "./CoordinatorCard";
import CoordinatorModal from "./CoordinatorModal";

const coordinators = {
  head: {
    name: "Pavan",
    rollNumber: "226Q1A4639",
    phone: "+91 9290108844",
    duties: [
      "Hostel incharge in absence of Prof Murali sir",
      "Monitoring all coordinators",
      "Daily NYT attendance",
      "Oversee hackathon and event duties",
      "Medical emergencies coordination",
      "Inspection and management duties",
      "Reports to officials about hostel issues"
    ]
  },
  coordinators: [
    // 4th Year D-Block
    {
      name: "Uday",
      rollNumber: "226Q1A4229",
      phone: "+91 9381705581",
      duties: [
        "Report hostel issues to officials",
        "Nighttime rounds and monitoring",
        "Assist in hackathon night duties",
        "Food & accommodation fee collection",
        "Medical emergency support",
        "General supervision and project/academic support"
      ]
    },
    {
      name: "Kalyan",
      rollNumber: "22B21A4531",
      phone: "+91 6305030599",
      duties: [
        "Cafe & mess supervision",
        "Night mess duties coordination",
        "Monitor food serving and clean tables",
        "Assist in hackathon night duties",
        "Inspection & college events participation"
      ]
    },

    // 3rd Year D-Block
    {
      name: "Satwik",
      rollNumber: "236Q1A4214",
      phone: "+91 8367526296",
      duties: [
        "Medical support and emergencies",
        "Night and afternoon cafe duties",
        "CRT class coordination",
        "Study hours supervision for 3rd years",
        "Medical kit maintenance",
        "Campus rounds and monitoring health"
      ]
    },
    {
      name: "Babi",
      rollNumber: "23B21A4357",
      phone: "+91 8688588641",
      duties: [
        "Study hours monitoring",
        "Cafe duty (8:30 am - 12:00 pm)",
        "Assist in hackathon night duties",
        "Monitor cleanliness and attendance",
        "Night mess support",
        "Help in food transport if needed"
      ]
    },

    // 2nd Year D-Block
    {
      name: "Dhanunjay",
      rollNumber: "24B21A4401",
      phone: "+91 9000000001",
      duties: [
        "Water maintenance (D-block)",
        "Motor and tank cleanliness",
        "Night mess support",
        "Assist hackathon night duties",
        "Emergency student support",
        "Attend special college events"
      ]
    },
    {
      name: "Nithin",
      rollNumber: "246Q1A4208",
      phone: "+91 8186070326",
      duties: [
        "Water maintenance (D-block)",
        "Motor and tank cleanliness",
        "Nighttime rounds (11:30pm - 12:00am)",
        "Assist hackathon night duties",
        "Emergency support",
        "General supervision duties"
      ]
    },
    {
      name: "Nivas Bobby",
      rollNumber: "24B21A4414",
      phone: "+91 9063792604",
      duties: [
        "Boiler maintenance (D-block)",
        "Monitor motor and tank cleanliness",
        "Night mess support",
        "Assist hackathon night duties",
        "Inspection & event participation"
      ]
    },
    {
      name: "Durga Rao",
      rollNumber: "24B21A4420",
      phone: "+91 9000000002",
      duties: [
        "Breakfast serving duty",
        "Boiler maintenance (D-block)",
        "Night mess support",
        "Assist hackathon night duties",
        "Attendance during study hours",
        "Event participation"
      ]
    },

    // 1st Year E-Block
    {
      name: "Harsha",
      rollNumber: "24B21A4256",
      phone: "+91 9701368489",
      duties: [
        "E-Block overall updater",
        "Breakfast serving and monitoring",
        "Night mess duties",
        "Event assistance (Teachers/Engineers Day)",
        "Attendance & discipline monitoring",
        "Medical kit maintenance"
      ]
    },
    {
      name: "Naveen",
      rollNumber: "24B21A4257",
      phone: "+91 9000000003",
      duties: [
        "Breakfast serving duty",
        "Night mess support",
        "Monitor lunch tables for cleanliness",
        "Assist in study hours for 1st years",
        "Water & generator monitoring (E-block)"
      ]
    },
    {
      name: "Karthikeya",
      rollNumber: "24B21A4258",
      phone: "+91 9000000004",
      duties: [
        "Breakfast serving duty",
        "Night mess support",
        "Assist in study hours for 1st years",
        "Water & generator monitoring (E-block)"
      ]
    },
    {
      name: "Charan Teja",
      rollNumber: "246Q1A4306",
      phone: "+91 7780129512",
      duties: [
        "Women's food transport lead",
        "Coordinate food transport during NMR absence",
        "Night mess serving",
        "Assist other coordinators in special events",
        "Inter-block coordination",
        "Maintain permission forms, attendance books, and hostel important papers"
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
        dutyTitle={
          selectedCoordinator === coordinators.head
            ? "Head Coordinator Duties"
            : "Coordinator Duties"
        }
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default CoordinatorHierarchy;
