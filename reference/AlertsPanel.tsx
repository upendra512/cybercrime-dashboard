import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const alerts = [
  {
    id: 1,
    type: "critical",
    title: "High-risk ATM cluster detected",
    location: "South Delhi",
    time: "2 min ago",
    description: "Multiple complaints targeting same area",
  },
  {
    id: 2,
    type: "warning",
    title: "Unusual withdrawal pattern",
    location: "Pune Central",
    time: "15 min ago",
    description: "Predicted cash-out in next 4 hours",
  },
  {
    id: 3,
    type: "info",
    title: "Bank surveillance activated",
    location: "Gurgaon Sector 29",
    time: "1 hour ago",
    description: "Coordinated with local law enforcement",
  },
  {
    id: 4,
    type: "warning",
    title: "Mule account activity",
    location: "Noida Extension",
    time: "2 hours ago",
    description: "3 linked accounts identified",
  },
];

const getAlertColor = (type: string) => {
  switch (type) {
    case "critical":
      return "bg-destructive/10 text-destructive border-destructive/20";
    case "warning":
      return "bg-warning/10 text-warning border-warning/20";
    case "info":
      return "bg-primary/10 text-primary border-primary/20";
    default:
      return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

const AlertsPanel = () => {
  return (
    <Card className="p-6 bg-card border-border shadow-card h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-destructive/10">
            <Bell className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Active Alerts</h2>
            <p className="text-sm text-muted-foreground">Real-time notifications</p>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="flex-1 space-y-3 overflow-y-auto">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="group p-4 rounded-lg bg-secondary/30 border border-border hover:border-primary/50 transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-2">
              <Badge variant="outline" className={getAlertColor(alert.type)}>
                {alert.type.toUpperCase()}
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {alert.time}
              </span>
            </div>
            
            <h4 className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
              {alert.title}
            </h4>
            
            <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{alert.location}</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <Button variant="outline" className="w-full mt-4">
        View All Alerts
      </Button>
    </Card>
  );
};

export default AlertsPanel;
