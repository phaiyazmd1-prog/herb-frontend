import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Sprout, 
  FlaskConical, 
  Factory, 
  Truck, 
  ShieldCheck, 
  Leaf
} from "lucide-react";

export interface UserRole {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  features: string[];
}

const roles: UserRole[] = [
  {
    id: "farmer",
    name: "Farmer/Collector",
    description: "Record harvest data and geo-tag collection points",
    icon: Sprout,
    color: "bg-gradient-to-r from-green-500 to-emerald-600",
    features: ["Geo-tagged collection", "Upload harvest photos", "Track quantities", "Mobile app access"]
  },
  {
    id: "lab",
    name: "Testing Laboratory",
    description: "Log quality test results and certifications",
    icon: FlaskConical,
    color: "bg-blue-500",
    features: ["Quality test logging", "Certificate management", "DNA barcoding", "Compliance tracking"]
  },
  {
    id: "manufacturer",
    name: "Manufacturer",
    description: "Track processing steps and formulation",
    icon: Factory,
    color: "bg-yellow-500",
    features: ["Processing workflows", "Batch management", "Quality control", "Formulation tracking"]
  },
  {
    id: "exporter",
    name: "Exporter",
    description: "Manage export documentation and shipments",
    icon: Truck,
    color: "bg-green-500",
    features: ["Export documentation", "Shipment tracking", "Compliance reports", "Batch verification"]
  },
  {
    id: "admin",
    name: "Blockchain Manager",
    description: "Oversee network and system administration",
    icon: ShieldCheck,
    color: "bg-red-500",
    features: ["Network management", "User permissions", "System monitoring", "Audit trails"]
  }
];

interface RoleSelectorProps {
  onRoleSelect: (role: UserRole) => void;
  onBack: () => void;
}

export const RoleSelector = ({ onRoleSelect, onBack }: RoleSelectorProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/20 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Leaf className="h-12 w-12 text-primary mr-3" />
            <h1 className="text-4xl font-bold text-foreground">Choose Your Role</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select your role in the Ayurvedic herb supply chain to access your personalized dashboard
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {roles.map((role) => {
            const IconComponent = role.icon;
            return (
              <Card 
                key={role.id}
                className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/50"
                onClick={() => onRoleSelect(role)}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 rounded-full ${role.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-foreground">{role.name}</CardTitle>
                  <CardDescription className="text-sm">{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {role.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    className="w-full mt-6 bg-gradient-to-r from-primary to-blue-600 text-white group-hover:shadow-md"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRoleSelect(role);
                    }}
                  >
                    Continue as {role.name}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Button variant="outline" onClick={onBack} className="px-8">
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};