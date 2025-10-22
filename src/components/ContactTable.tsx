import { Phone, Mail, User } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const contacts = [
  { name: "U. Lithin Pavan Sai", roll: "226Q1A4639", phone: "+91 9290108844" },
  { name: "N. Uday Kumar", roll: "226Q1A4229", phone: "+91 9381705581" },
  { name: "P. Kalyan Nagu", roll: "22B21A4531", phone: "+91 6305030599" },
  { name: "G. Sai Sathwik", roll: "236Q1A4214", phone: "+91 8367526296" },
  { name: "Janam Babi", roll: "23B21A4357", phone: "+91 8688588641" },
  { name: "G. Nithin Nivas Bobby", roll: "24B21A4414", phone: "+91 9063792604" },
  { name: "D. Nithin Reddy", roll: "246Q1A4208", phone: "+91 8186070326" },
  { name: "A. Charan Teja", roll: "246Q1A4306", phone: "+91 7780129512" },
  { name: "A. Harshavardhan", roll: "24B21A4256", phone: "+91 9701368489" }
];


const ContactTable = () => {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Phone className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Contact Information
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Quick reference for all coordinator contact details
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="rounded-xl border border-border overflow-hidden bg-card shadow-lg">
            <Table>
              <TableHeader>
                <TableRow className="bg-primary/5 hover:bg-primary/5">
                  <TableHead className="font-bold text-foreground">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Name
                    </div>
                  </TableHead>
                  <TableHead className="font-bold text-foreground">Roll Number</TableHead>
                  <TableHead className="font-bold text-foreground">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Phone Number
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.map((contact, index) => (
                  <TableRow
                    key={index}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <TableCell className="font-semibold">
                      {contact.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {contact.roll}
                    </TableCell>
                    <TableCell className="text-primary font-medium">
                      {contact.phone}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/20">
            <p className="text-sm text-center text-muted-foreground">
              <strong className="text-foreground">Note:</strong> For emergency situations outside regular hours, 
              contact the hostel incharge (Pavan) directly. For routine matters, reach out to the coordinator 
              responsible for that specific time slot or duty.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactTable;
