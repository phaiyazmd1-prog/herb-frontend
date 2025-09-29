import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  QrCode, 
  Scan, 
  MapPin, 
  Calendar, 
  User, 
  FlaskConical,
  Truck,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock traceability data
const mockTraceabilityData = {
  productId: "AYUR-ASH-2024-001",
  productName: "Organic Ashwagandha Root",
  batchNumber: "ASH-WH-240301",
  status: "verified",
  journey: [
    {
      stage: "Collection",
      date: "2024-03-01",
      location: "Rajasthan, India",
      coordinates: "26.9124, 75.7873",
      actor: "Ramesh Kumar",
      organization: "Organic Farmers Cooperative",
      details: "Wild harvested from certified organic zone",
      quality: "Grade A",
      icon: MapPin
    },
    {
      stage: "Quality Testing",
      date: "2024-03-05",
      location: "Jaipur Testing Lab",
      coordinates: "26.9124, 75.7873",
      actor: "Dr. Priya Sharma",
      organization: "AyurLab Certifications",
      details: "Moisture: 8.2%, Heavy metals: Within limits, DNA verified",
      quality: "Certified",
      icon: FlaskConical
    },
    {
      stage: "Processing",
      date: "2024-03-10",
      location: "Mumbai Processing Unit",
      coordinates: "19.0760, 72.8777",
      actor: "AyurManufacturing Ltd",
      organization: "Licensed Processor",
      details: "Cleaned, dried, powdered under GMP conditions",
      quality: "Grade A",
      icon: Truck
    }
  ]
};

interface QRScannerProps {
  onClose?: () => void;
}

export const QRScanner = ({ onClose }: QRScannerProps) => {
  const [scannedCode, setScannedCode] = useState("");
  const [traceabilityData, setTraceabilityData] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(false);
  const { toast } = useToast();

  const handleScan = async () => {
    if (!scannedCode) {
      toast({
        title: "Error",
        description: "Please enter a QR code to scan",
        variant: "destructive"
      });
      return;
    }

    setIsScanning(true);
    
    // Simulate scanning delay
    setTimeout(() => {
      setTraceabilityData(mockTraceabilityData);
      setIsScanning(false);
      toast({
        title: "Product Verified",
        description: "Traceability data loaded successfully",
      });
    }, 1500);
  };

  const handleManualEntry = () => {
    setScannedCode("AYUR-ASH-2024-001");
    handleScan();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* QR Scanner Interface */}
      <Card className="bg-gradient-card">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <QrCode className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-2xl">Product Traceability Scanner</CardTitle>
          <CardDescription>
            Scan a QR code or enter product ID to view complete supply chain journey
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-4">
            <Input
              placeholder="Enter QR code or Product ID"
              value={scannedCode}
              onChange={(e) => setScannedCode(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleScan} disabled={isScanning} className="bg-gradient-primary">
              <Scan className="h-4 w-4 mr-2" />
              {isScanning ? "Scanning..." : "Scan"}
            </Button>
          </div>
          
          <div className="text-center">
            <Button variant="outline" onClick={handleManualEntry}>
              Try Demo Product
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Traceability Results */}
      {traceabilityData && (
        <div className="space-y-6">
          {/* Product Overview */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <span>{traceabilityData.productName}</span>
                  </CardTitle>
                  <CardDescription>
                    Product ID: {traceabilityData.productId} | Batch: {traceabilityData.batchNumber}
                  </CardDescription>
                </div>
                <Badge className="bg-success text-success-foreground">
                  Verified Authentic
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Supply Chain Journey */}
          <Card>
            <CardHeader>
              <CardTitle>Supply Chain Journey</CardTitle>
              <CardDescription>
                Complete traceability from farm to shelf
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {traceabilityData.journey.map((stage: any, index: number) => {
                  const IconComponent = stage.icon;
                  return (
                    <div key={index} className="relative">
                      {/* Connection Line */}
                      {index < traceabilityData.journey.length - 1 && (
                        <div className="absolute left-6 top-12 w-0.5 h-16 bg-border"></div>
                      )}
                      
                      <div className="flex space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                            <IconComponent className="h-6 w-6 text-primary-foreground" />
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-semibold text-foreground">{stage.stage}</h3>
                            <Badge variant="secondary">{stage.quality}</Badge>
                          </div>
                          
                          <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4" />
                              <span>{stage.date}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin className="h-4 w-4" />
                              <span>{stage.location}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4" />
                              <span>{stage.actor}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="font-medium">{stage.organization}</span>
                            </div>
                          </div>
                          
                          <p className="mt-2 text-sm text-foreground">{stage.details}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Scan Another */}
          <div className="text-center">
            <Button 
              variant="outline" 
              onClick={() => {
                setTraceabilityData(null);
                setScannedCode("");
              }}
            >
              Scan Another Product
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};