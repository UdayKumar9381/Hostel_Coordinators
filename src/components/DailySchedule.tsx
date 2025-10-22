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
  { time: "5:30 - 6:30 AM", duty: "Breakfast Preparation", coordinators: "Uday, Kalyan" },
  { time: "6:30 - 7:30 AM", duty: "Breakfast Serving", coordinators: "Satwik, Babi" },
  { time: "8:00 - 9:00 AM", duty: "Morning Attendance", coordinators: "Uday, Nivas" },
  { time: "10:00 - 11:00 AM", duty: "Cafe Duties", coordinators: "Satwik, Nithin" },
  { time: "12:30 - 2:00 PM", duty: "Lunch Management", coordinators: "Kalyan, Harsha" },
  { time: "4:00 - 5:00 PM", duty: "Evening Cafe", coordinators: "Babi, Charan" },
  { time: "7:00 - 9:00 PM", duty: "Dinner Supervision", coordinators: "Uday, Satwik" },
  { time: "9:00 - 11:00 PM", duty: "Night Study Hours", coordinators: "Kalyan, Nivas, Nithin" },
  { time: "11:00 - 11:30 PM", duty: "Night Attendance", coordinators: "Harsha, Charan" },
  { time: "11:30 - 12:00 AM", duty: "Campus Rounds", coordinators: "Babi, Uday" },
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
