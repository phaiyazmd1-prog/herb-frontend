import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Database, Users, Package, CheckCircle, Clock, Wifi, Shield } from "lucide-react";

const blockchainData = {
  "stats": {
    "totalTransactions": 15247,
    "activeNodes": 23,
    "herbBatches": 1834,
    "verifiedFarmers": 456
  },
  "networkHealth": {
    "healthPercent": 98.5,
    "consensusRate": 99.2,
    "blockTime": "3.2s",
    "latency": "45ms",
    "dataIntegrity": "100%",
    "status": "Healthy"
  },
  "recentTransactions": [
    {
      "stage": "Collection",
      "batchId": "ASH-2024-001",
      "farmer": "Rajesh Kumar Sharma",
      "hash": "0x89af65...aedf879",
      "date": "2024-01-25T16:51:30",
      "status": "Confirmed"
    },
    {
      "stage": "Quality Test",
      "batchId": "TUR-2024-032",
      "farmer": "Priya Devi",
      "hash": "0x3e7d5a...42df3f6",
      "date": "2024-01-25T15:45:10",
      "status": "Confirmed"
    },
    {
      "stage": "Processing",
      "batchId": "BRA-2024-018",
      "farmer": "Suresh Patel",
      "hash": "0xb01d88...1a8cd05",
      "date": "2024-01-25T14:30:20",
      "status": "Pending"
    },
    {
      "stage": "Packaging",
      "batchId": "NEE-2024-095",
      "farmer": "Anita Singh",
      "hash": "0x42c42f...4bb4c9c",
      "date": "2024-01-25T11:05:30",
      "status": "Confirmed"
    }
  ],
  "nodeDistribution": {
    "farmerNodes": 12,
    "processingNodes": 6,
    "validatorNodes": 5
  }
};

export default function BlockchainDashboard() {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case "Collection": return <Package className="w-4 h-4" />;
      case "Quality Test": return <CheckCircle className="w-4 h-4" />;
      case "Processing": return <Activity className="w-4 h-4" />;
      case "Packaging": return <Database className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getHealthColor = (percent: number) => {
    if (percent >= 95) return "text-green-600";
    if (percent >= 80) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-blue-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-800">Blockchain Network Dashboard</h1>
          <p className="text-gray-600">Real-time monitoring of the Ayurvedic herb traceability network</p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Transactions</CardTitle>
              <Activity className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-800">{blockchainData.stats.totalTransactions.toLocaleString()}</div>
              <p className="text-xs text-gray-500 mt-1">Network activity</p>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Active Nodes</CardTitle>
              <Wifi className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-800">{blockchainData.stats.activeNodes}</div>
              <p className="text-xs text-gray-500 mt-1">Connected participants</p>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Herb Batches</CardTitle>
              <Package className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-800">{blockchainData.stats.herbBatches.toLocaleString()}</div>
              <p className="text-xs text-gray-500 mt-1">Tracked batches</p>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Verified Farmers</CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-800">{blockchainData.stats.verifiedFarmers}</div>
              <p className="text-xs text-gray-500 mt-1">Registered farmers</p>
            </CardContent>
          </Card>
        </div>

        {/* Network Health Card */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-800">
              <Shield className="h-5 w-5" />
              Network Health
            </CardTitle>
            <CardDescription className="text-gray-600">
              Overall system performance and reliability metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              <div className="text-center">
                <div className={`text-2xl font-bold ${getHealthColor(blockchainData.networkHealth.healthPercent)}`}>
                  {blockchainData.networkHealth.healthPercent}%
                </div>
                <p className="text-sm text-gray-600">Overall Health</p>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold text-gray-800">{blockchainData.networkHealth.consensusRate}%</div>
                <p className="text-sm text-gray-600">Consensus Rate</p>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold text-gray-800">{blockchainData.networkHealth.blockTime}</div>
                <p className="text-sm text-gray-600">Block Time</p>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold text-gray-800">{blockchainData.networkHealth.latency}</div>
                <p className="text-sm text-gray-600">Latency</p>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold text-gray-800">{blockchainData.networkHealth.dataIntegrity}</div>
                <p className="text-sm text-gray-600">Data Integrity</p>
              </div>
              <div className="text-center">
                <Badge variant={blockchainData.networkHealth.status === "Healthy" ? "default" : "secondary"}>
                  {blockchainData.networkHealth.status}
                </Badge>
                <p className="text-sm text-gray-600 mt-1">Status</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Transactions */}
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-gray-800">Recent Transactions</CardTitle>
              <CardDescription className="text-gray-600">
                Latest blockchain transactions across the supply chain
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {blockchainData.recentTransactions.map((transaction, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getStageIcon(transaction.stage)}
                      <div>
                        <div className="font-medium text-gray-800">{transaction.batchId}</div>
                        <div className="text-sm text-gray-600">{transaction.farmer}</div>
                        <div className="text-xs text-gray-500 font-mono">{transaction.hash}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={transaction.status === "Confirmed" ? "default" : "secondary"}>
                        {transaction.status}
                      </Badge>
                      <div className="text-xs text-gray-500 mt-1">
                        {formatDate(transaction.date)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Network Node Distribution */}
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-gray-800">Network Node Distribution</CardTitle>
              <CardDescription className="text-gray-600">
                Active nodes across different network participants
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="font-medium text-gray-800">Farmer Nodes</div>
                      <div className="text-sm text-gray-600">Collection points</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-800">
                    {blockchainData.nodeDistribution.farmerNodes}
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Activity className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="font-medium text-gray-800">Processing Nodes</div>
                      <div className="text-sm text-gray-600">Processing facilities</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-800">
                    {blockchainData.nodeDistribution.processingNodes}
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="font-medium text-gray-800">Validator Nodes</div>
                      <div className="text-sm text-gray-600">QA labs</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-800">
                    {blockchainData.nodeDistribution.validatorNodes}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}