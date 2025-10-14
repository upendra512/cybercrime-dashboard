import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, AlertTriangle, MapPin, DollarSign, Activity } from "lucide-react";

const metrics = [
  {
    label: "Active Threats",
    value: "247",
    change: "+12.5%",
    trend: "up",
    icon: AlertTriangle,
    color: "text-destructive",
  },
  {
    label: "High-Risk Zones",
    value: "18",
    change: "+3",
    trend: "up",
    icon: MapPin,
    color: "text-warning",
  },
  {
    label: "Predicted Amount",
    value: "₹42.8L",
    change: "-8.3%",
    trend: "down",
    icon: DollarSign,
    color: "text-primary",
  },
  {
    label: "Prevention Rate",
    value: "78.4%",
    change: "+5.2%",
    trend: "up",
    icon: Activity,
    color: "text-success",
  },
];

const MetricsGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        const isPositive = metric.trend === "down" ? metric.label.includes("Amount") : metric.trend === "up";
        
        return (
          <Card 
            key={index} 
            className="p-6 bg-card border-border hover:shadow-glow transition-all duration-300 cursor-pointer group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                <h3 className="text-3xl font-bold text-foreground mb-2">{metric.value}</h3>
                <div className="flex items-center gap-1">
                  {isPositive ? (
                    <TrendingUp className="w-4 h-4 text-success" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-destructive" />
                  )}
                  <span className={`text-sm font-medium ${isPositive ? 'text-success' : 'text-destructive'}`}>
                    {metric.change}
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-lg bg-secondary/50 group-hover:bg-secondary transition-colors`}>
                <Icon className={`w-6 h-6 ${metric.color}`} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default MetricsGrid;
