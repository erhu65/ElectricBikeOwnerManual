"use client";

import { Battery, Zap, Wrench, Settings } from "lucide-react";

interface ItemLifeInfo {
  name: string;
  icon: string;
  health: string;
  healthStatus: "excellent" | "good" | "fair" | "poor";
  remainingLife: number; // percentage
  estimatedYears: number;
  details?: {
    label: string;
    value: string;
  }[];
}

interface ItemLifeInfoCardProps {
  item: ItemLifeInfo;
}

const ItemLifeInfoCard = ({ item }: ItemLifeInfoCardProps) => {
  const getHealthColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "text-green-600 bg-green-100";
      case "good":
        return "text-green-600 bg-green-100";
      case "fair":
        return "text-yellow-600 bg-yellow-100";
      case "poor":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "battery":
        return <Battery className="w-5 h-5" />;
      case "motor":
        return <Zap className="w-5 h-5" />;
      case "controller":
        return <Settings className="w-5 h-5" />;
      default:
        return <Wrench className="w-5 h-5" />;
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return "bg-green-500";
    if (percentage >= 60) return "bg-yellow-500";
    if (percentage >= 40) return "bg-orange-500";
    return "bg-red-500";
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-center mb-3">
        <div className={`p-2 rounded-lg mr-3 ${getHealthColor(item.healthStatus)}`}>
          {getIcon(item.icon)}
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 flex items-center">
            {item.name}
          </h4>
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getHealthColor(item.healthStatus)}`}>
            {item.health}
          </span>
        </div>
      </div>

      {/* Life Information */}
      <div className="space-y-3">
        {/* Remaining Life */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium text-gray-700">Remaining Life</span>
            <span className="text-sm font-semibold text-gray-900">{item.remainingLife}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(item.remainingLife)}`}
              style={{ width: `${item.remainingLife}%` }}
            />
          </div>
        </div>

        {/* Estimated Years */}
        <div className="flex justify-between items-center py-2 border-t border-gray-100">
          <span className="text-sm text-gray-600">Estimated Lifespan</span>
          <span className="text-sm font-medium text-gray-900">
            ~{item.estimatedYears} years
          </span>
        </div>

        {/* Additional Details */}
        {item.details && item.details.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-gray-100">
            {item.details.map((detail, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-xs text-gray-500">{detail.label}</span>
                <span className="text-xs font-medium text-gray-700">{detail.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemLifeInfoCard;
