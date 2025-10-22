import Hero from "@/components/Hero";
import CoordinatorHierarchy from "@/components/CoordinatorHierarchy";
import DutiesSection from "@/components/DutiesSection";
import DailySchedule from "@/components/DailySchedule";
import ContactTable from "@/components/ContactTable";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <CoordinatorHierarchy />
      <DutiesSection />
      <DailySchedule />
      <ContactTable />
      <Footer />
    </div>
  );
};

export default Index;
