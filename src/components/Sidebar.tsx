import React from "react";
import {
  Home,
  ChefHat,
  CreditCard,
  ShoppingCart,
  Users,
  DollarSign,
  Package,
  Utensils,
  BarChart3,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
}) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "menu", label: "Menu Management", icon: ChefHat },
    { id: "subscriptions", label: "Subscription Plans", icon: CreditCard },
    { id: "bulk-orders", label: "Bulk Orders", icon: ShoppingCart },
    { id: "members", label: "Members", icon: Users },
    { id: "payments", label: "Payment Tracking", icon: DollarSign },
    { id: "inventory", label: "Inventory", icon: Package },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 shadow-lg">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-lg flex items-center justify-center">
            <Utensils className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Meal Nest</h1>
            <p className="text-sm text-gray-500">Smart Mess Management</p>
          </div>
        </div>
      </div>

      <nav className="mt-6 px-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-xl transition-all duration-200 mb-2 ${
                activeTab === item.id
                  ? "bg-orange-50 text-orange-700 border-l-4 border-orange-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${activeTab === item.id ? "text-orange-600" : ""}`}
              />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
