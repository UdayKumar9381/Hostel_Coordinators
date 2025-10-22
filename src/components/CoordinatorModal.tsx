import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Phone, User, CheckCircle2 } from "lucide-react";

interface CoordinatorModalProps {
  coordinator: {
    name: string;
    rollNumber: string;
    phone: string;
    duties: string[];
  } | null;
  dutyTitle: string;
  isOpen: boolean;
  onClose: () => void;
}


const CoordinatorModal = ({ coordinator, dutyTitle, isOpen, onClose }: CoordinatorModalProps) => {
  if (!coordinator) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
  <DialogTitle className="flex flex-col gap-1">
    <div className="flex items-center gap-3 text-2xl font-bold">
      <div className="p-2 bg-primary/10 rounded-lg">
        <User className="w-6 h-6 text-primary" />
      </div>
      {coordinator.name}
    </div>
    {/* Duty title appears right under the name */}
    <span className="text-sm text-muted-foreground font-medium">
      {dutyTitle}
    </span>
  </DialogTitle>
</DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Roll Number</p>
              <p className="font-semibold">{coordinator.rollNumber}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Contact</p>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <p className="font-semibold">{coordinator.phone}</p>
              </div>
            </div>
          </div>

          {/* Duties */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              Key Responsibilities
            </h3>
            <ul className="space-y-3">
              {coordinator.duties.map((duty, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-3 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-sm">{duty}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CoordinatorModal;
