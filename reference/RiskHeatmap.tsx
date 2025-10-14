import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Filter, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const hotspots = [
  { id: 1, location: "Connaught Place, Delhi", risk: "critical", amount: "₹8.2L", cases: 24, lat: 28.6289, lng: 77.2065 },
  { id: 2, location: "Andheri West, Mumbai", risk: "high", amount: "₹6.5L", cases: 18, lat: 19.1136, lng: 72.8697 },
  { id: 3, location: "Koramangala, Bangalore", risk: "high", amount: "₹5.8L", cases: 15, lat: 12.9352, lng: 77.6245 },
  { id: 4, location: "Park Street, Kolkata", risk: "medium", amount: "₹4.1L", cases: 12, lat: 22.5540, lng: 88.3516 },
  { id: 5, location: "T. Nagar, Chennai", risk: "medium", amount: "₹3.9L", cases: 10, lat: 13.0418, lng: 80.2341 },
];

const getRiskColor = (risk: string) => {
  switch (risk) {
    case "critical":
      return "bg-destructive/10 text-destructive border-destructive/20";
    case "high":
      return "bg-warning/10 text-warning border-warning/20";
    case "medium":
      return "bg-primary/10 text-primary border-primary/20";
    default:
      return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

const RiskHeatmap = () => {
  return (
    <Card className="p-6 bg-card border-border shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Predicted Withdrawal Hotspots</h2>
            <p className="text-sm text-muted-foreground">Real-time risk analysis across regions</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Map Placeholder - In production, integrate with Google Maps/Mapbox */}
      <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden bg-secondary/30 border border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-destructive/5" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-primary/30 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Interactive map visualization</p>
            <p className="text-xs text-muted-foreground/70">GIS-enabled heatmap with real-time updates</p>
          </div>
        </div>

        {/* Simulated hotspot markers */}
        {hotspots.map((spot, idx) => (
          <div
            key={spot.id}
            className="absolute w-4 h-4 rounded-full animate-pulse"
            style={{
              left: `${20 + idx * 15}%`,
              top: `${30 + (idx % 3) * 20}%`,
              background: spot.risk === 'critical' ? 'hsl(var(--destructive))' : 
                         spot.risk === 'high' ? 'hsl(var(--warning))' : 
                         'hsl(var(--primary))',
              boxShadow: `0 0 20px ${spot.risk === 'critical' ? 'hsl(var(--destructive))' : 
                                    spot.risk === 'high' ? 'hsl(var(--warning))' : 
                                    'hsl(var(--primary))'}`,
            }}
          />
        ))}
      </div>

      {/* Hotspot List */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Top Risk Locations</h3>
        {hotspots.map((spot) => (
          <div
            key={spot.id}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border hover:border-primary/50 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="flex flex-col">
                <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {spot.location}
                </span>
                <span className="text-sm text-muted-foreground">{spot.cases} predicted cases</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold text-foreground">{spot.amount}</p>
                <p className="text-xs text-muted-foreground">Est. Amount</p>
              </div>
              <Badge variant="outline" className={getRiskColor(spot.risk)}>
                {spot.risk.toUpperCase()}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default RiskHeatmap;
