import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Layout/Header";
import { RoleSelector, UserRole } from "@/components/Auth/RoleSelector";
import { AuthForm } from "@/components/Auth/AuthForm";
import { QRScanner } from "@/components/QRCode/QRScanner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Leaf,
  Shield,
  QrCode,
  Globe,
  Users,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

type AppState = "home" | "role-selection" | "auth" | "qr-scanner";

const Index = () => {
  const [currentState, setCurrentState] = useState<AppState>("home");
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    role: string;
    email: string;
  } | null>(null);

  const navigate = useNavigate();

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setCurrentState("auth");
  };

  const handleAuthSuccess = (user: {
    name: string;
    role: string;
    email: string;
  }) => {
    setCurrentUser(user);

    if (user.role === "admin") {
      navigate("/blockchain-dashboard");
    } else if (user.role === "farmer") {
      navigate("/farmer-dashboard");
    }
    else if (user.role === "lab") {
      navigate("/lab-testing");
    }
  };

  const renderContent = () => {
    switch (currentState) {
      case "role-selection":
        return (
          <RoleSelector
            onRoleSelect={handleRoleSelect}
            onBack={() => setCurrentState("home")}
          />
        );

      case "auth":
        return selectedRole ? (
          <AuthForm
            selectedRole={selectedRole}
            onBack={() => setCurrentState("role-selection")}
            onAuthSuccess={handleAuthSuccess}
          />
        ) : null;

      case "qr-scanner":
        return <QRScanner onClose={() => setCurrentState("home")} />;

      default:
        return <HomePage />;
    }
  };

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/10 to-primary/5">
      {/* Hero Section with farmer background */}
      <section
        className="relative py-20 px-4 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/background.jpg')",
          filter: "blur(0px)",
        }}
      >
        {/* Optional dark overlay for readability (no blur) */}
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative container mx-auto max-w-6xl text-center text-white">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <Leaf className="h-16 w-16 text-primary" />
              <Shield className="h-8 w-8 text-blue-500 absolute -bottom-1 -right-1" />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">AyurTrace</h1>

          <p className="text-xl md:text-2xl mb-4 max-w-3xl mx-auto">
            Blockchain-Based Botanical Traceability System
          </p>

          <p className="text-lg mb-12 max-w-4xl mx-auto">
            Complete transparency from farm to shelf for Ayurvedic herbs.
            Geo-tagged collection, immutable records, and consumer verification
            through QR codes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-blue-600 text-white px-8 py-4 text-lg hover:from-primary/90 hover:to-blue-600/90"
              onClick={() => setCurrentState("role-selection")}
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="px-8 py-4 text-lg text-blue-500 border-blue-500 flex items-center justify-center"
              onClick={() => setCurrentState("qr-scanner")}
            >
              <QrCode className="mr-2 h-5 w-5" />
              Scan Product
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl grid md:grid-cols-3 gap-8">
          <Card className="text-center border-2 hover:border-primary/50 transition-colors bg-gradient-to-b from-card to-accent/20">
            <CardHeader>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
              <CardTitle>Blockchain Security</CardTitle>
              <CardDescription>
                Immutable records with smart contract validation ensure data
                integrity
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center border-2 hover:border-primary/50 transition-colors bg-gradient-to-b from-card to-accent/20">
            <CardHeader>
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <CardTitle>Complete Traceability</CardTitle>
              <CardDescription>
                Track every step from geo-tagged collection to final formulation
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center border-2 hover:border-primary/50 transition-colors bg-gradient-to-b from-card to-accent/20">
            <CardHeader>
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <CardTitle>Consumer Trust</CardTitle>
              <CardDescription>
                QR codes provide instant access to complete product journey
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto max-w-4xl grid md:grid-cols-2 gap-8">
          {/* Farmer Registration */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-6 w-6 mr-3 text-primary" />
                Farmer Registration
              </CardTitle>
              <CardDescription>
                Join the network and start recording your herb collections
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                className="w-full bg-gradient-to-r from-primary to-blue-600 text-white"
                onClick={() => setCurrentState("role-selection")}
              >
                Register as Farmer
              </Button>
            </CardContent>
          </Card>

          {/* Product Verification */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <QrCode className="h-6 w-6 mr-3 text-blue-500" />
                Product Verification
              </CardTitle>
              <CardDescription>
                Scan QR codes to verify product authenticity and traceability
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="outline"
                className="w-full text-blue-500 border-blue-500 flex items-center justify-center"
                onClick={() => setCurrentState("qr-scanner")}
              >
                <QrCode className="mr-2 h-5 w-5" />
                Scan QR Code
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="text-3xl font-bold text-primary">500+</p>
            <p className="text-muted-foreground">Registered Farmers</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-500">50+</p>
            <p className="text-muted-foreground">Testing Labs</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-green-500">10,000+</p>
            <p className="text-muted-foreground">Products Tracked</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-yellow-500">25+</p>
            <p className="text-muted-foreground">Herb Varieties</p>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header
        currentUser={currentUser}
        onAuthClick={() => setCurrentState("role-selection")}
      />
      {renderContent()}
    </div>
  );
};

export default Index;
