import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sprout, 
  MapPin, 
  Camera, 
  Upload, 
  QrCode,
  TrendingUp,
  Calendar,
  Package
} from "lucide-react";

const mockHarvests = [
  {
    id: "HRV-001",
    herb: "Ashwagandha",
    quantity: "Batch ID",
    // date: "2024-03-15",
    // location: "Farm Plot A-3",
    status: "verified",
    qrCode: "generated"
  },
  {
    id: "HRV-002", 
    herb: "Turmeric",
    quantity: "Batch ID",
    // date: "2024-03-12",
    // location: "Farm Plot B-1",
    status: "pending",
    qrCode: "pending"
  }
];

export const FarmerDashboard = () => {
  const [activeTab, setActiveTab] = useState("Batch review");

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-hero rounded-lg p-6 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <Sprout className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Farmer Dashboard</h1>
            <p className="opacity-90">Manage your herb collections and track their journey</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Package className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold text-foreground">12</p>
                <p className="text-sm text-muted-foreground">Total Harvests</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-8 w-8 text-success" />
              <div>
                <p className="text-2xl font-bold text-foreground">₹45,600</p>
                <p className="text-sm text-muted-foreground">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <QrCode className="h-8 w-8 text-trust" />
              <div>
                <p className="text-2xl font-bold text-foreground">8</p>
                <p className="text-sm text-muted-foreground">QR Generated</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <MapPin className="h-8 w-8 text-warning" />
              <div>
                <p className="text-2xl font-bold text-foreground">3</p>
                <p className="text-sm text-muted-foreground">Active Plots</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Batch review</TabsTrigger>
          {/* <TabsTrigger value="harvest">New Harvest</TabsTrigger> */}
          <TabsTrigger value="history">Records</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Recent Harvests */}
          <Card>
            <CardHeader>
              <CardTitle>Batch ID</CardTitle>
              <CardDescription>Your latest herb collections</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockHarvests.map((harvest) => (
                  <div key={harvest.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Sprout className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{harvest.herb}</h3>
                        <p className="text-sm text-muted-foreground">
                          {harvest.quantity} • {harvest.location}
                        </p>
                        <p className="text-xs text-muted-foreground">{harvest.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge 
                        variant={harvest.status === "verified" ? "default" : "secondary"}
                        className={harvest.status === "verified" ? "bg-success" : ""}
                      >
                        {harvest.status}
                      </Badge>
                      {harvest.qrCode === "generated" && (
                        <Button size="sm" variant="outline">
                          <QrCode className="h-4 w-4 mr-2" />
                          View QR
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="harvest" className="space-y-6">
          {/* New Harvest Form */}
          <Card>
            <CardHeader>
              <CardTitle>Record New Harvest</CardTitle>
              <CardDescription>Log your herb collection with geo-tagging</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Herb Selection */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3 flex items-center">
                    <Sprout className="h-5 w-5 mr-2 text-primary" />
                    Herb Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium">Herb Type</label>
                      <select className="w-full mt-1 p-2 border rounded">
                        <option>Ashwagandha</option>
                        <option>Turmeric</option>
                        <option>Neem</option>
                        <option>Brahmi</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Quantity (kg)</label>
                      <input type="number" className="w-full mt-1 p-2 border rounded" placeholder="25" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Quality Grade</label>
                      <select className="w-full mt-1 p-2 border rounded">
                        <option>Grade A (Premium)</option>
                        <option>Grade B (Standard)</option>
                        <option>Grade C (Basic)</option>
                      </select>
                    </div>
                  </div>
                </Card>

                {/* Location & Photos */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3 flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-primary" />
                    Location & Evidence
                  </h3>
                  <div className="space-y-3">
                    <Button className="w-full bg-gradient-primary">
                      <MapPin className="h-4 w-4 mr-2" />
                      Capture GPS Location
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Camera className="h-4 w-4 mr-2" />
                      Take Harvest Photos
                    </Button>
                    <div className="text-xs text-muted-foreground p-2 bg-muted rounded">
                      GPS: 26.9124°N, 75.7873°E<br />
                      Location: Farm Plot A-3, Rajasthan
                    </div>
                  </div>
                </Card>
              </div>

              <div className="flex justify-end space-x-3">
                <Button variant="outline">Save as Draft</Button>
                <Button className="bg-gradient-primary">
                  <Upload className="h-4 w-4 mr-2" />
                  Submit to Blockchain
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          {/* Harvest History */}
          <Card>
            <CardHeader>
              <CardTitle>Harvest History</CardTitle>
              <CardDescription>Complete record of your submissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockHarvests.concat([
                  {
                    id: "HRV-003",
                    herb: "Neem",
                    quantity: "Batch ID",
                    // date: "2024-03-08",
                    // location: "Farm Plot C-2",
                    status: "verified",
                    qrCode: "generated"
                  }
                ]).map((harvest) => (
                  <div key={harvest.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Sprout className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">{harvest.herb}</h3>
                        <p className="text-sm text-muted-foreground">
                          {harvest.quantity} • {harvest.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge 
                        variant={harvest.status === "verified" ? "default" : "secondary"}
                        className={harvest.status === "verified" ? "bg-success" : ""}
                      >
                        {harvest.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};