import { Clock } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const schedule = [
  { time: "5:30 - 7:30 AM", duty: "Prepare breakfast for women & monitor mess cleanliness", coordinators: "Charan Teja" },
  { time: "6:30 - 9:00 AM", duty: "Breakfast serving & monitoring clean tables, refill items", coordinators: "Harsha, Naveen, Karthikeya, Durga Rao" },
  { time: "8:30 AM - 12:00 PM", duty: "Cafe duty", coordinators: "Babi" },
  { time: "12:00 - 2:00 PM", duty: "Cafe duty", coordinators: "Pavan, Uday, Kalyan" },
  { time: "12:00 - 2:00 PM", duty: "Mess duty: book writing & monitoring lunch tables", coordinators: "Harsha, Durga Rao, Naveen" },
  { time: "2:00 - 5:00 PM", duty: "Cafe duty", coordinators: "Satwik" },
  { time: "6:30 - 8:15 PM", duty: "Cafe duty", coordinators: "Satwik, Babi, Karthikeya" },
  { time: "6:20 - 8:15 PM", duty: "Night mess serving & monitoring dining area", coordinators: "Pavan, Uday, Kalyan, Nivas Bobby, Dhanunjay, Nithin, Charan Teja" },
  { time: "7:30 - 9:00 PM", duty: "Night study hours per year block", coordinators: "Satwik (3rd), Durga Rao (2nd), Naveen & Harsha (1st)" },
  { time: "9:30 PM", duty: "Take night attendance, collect food & accommodation fees, report", coordinators: "All coordinators" },
  { time: "11:30 PM - 12:00 AM", duty: "Nighttime campus rounds", coordinators: "Uday, Pavan, Nithin (others join if needed)" },
  { time: "Water/Boiler/Generator Duties", duty: "Maintain motors, tanks, and cleanliness", coordinators: "Dhanunjay, Nithin (D-block water), Nivas Bobby, Durga Rao (boiler), Harsha, Naveen, Karthikeya, Charan Teja (E-block & generator)" }
];


const DailySchedule = () => {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Clock className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Daily Schedule
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hourly duty assignments for smooth hostel operations
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="rounded-xl border border-border overflow-hidden bg-card shadow-lg">
            <Table>
              <TableHeader>
                <TableRow className="bg-primary/5 hover:bg-primary/5">
                  <TableHead className="font-bold text-foreground">Time Slot</TableHead>
                  <TableHead className="font-bold text-foreground">Duty</TableHead>
                  <TableHead className="font-bold text-foreground">Coordinators</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {schedule.map((slot, index) => (
                  <TableRow
                    key={index}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <TableCell className="font-semibold text-primary">
                      {slot.time}
                    </TableCell>
                    <TableCell className="font-medium">{slot.duty}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {slot.coordinators}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailySchedule;
