import { GraduationCap, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-primary to-accent text-white py-12 px-4">
      <div className="container mx-auto">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
              <GraduationCap className="w-10 h-10" />
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-2">
              Kakinada Institute of Engineering & Technology
            </h3>
            <p className="text-white/90 text-lg">
              Hostel Coordination Team
            </p>
          </div>

          <div className="h-px w-32 mx-auto bg-white/20" />

          <div className="space-y-2">
            <p className="font-semibold flex items-center justify-center gap-2">
              Prepared with <Heart className="w-4 h-4 fill-current" /> by
            </p>
            <p className="text-xl font-bold">N. Uday Kumar</p>
            <p className="text-white/90">4th Year Coordinator (D-Block)</p>
          </div>

          <div className="pt-6 border-t border-white/20">
            <p className="text-sm text-white/70">
              © {new Date().getFullYear()} KIET Hostel Coordination. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
