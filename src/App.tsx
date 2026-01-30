import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { MenuManagement } from './components/MenuManagement';
import { SubscriptionPlans } from './components/SubscriptionPlans';
import { BulkOrders } from './components/BulkOrders';
import { MemberManagement } from './components/MemberManagement';
import { PaymentTracking } from './components/PaymentTracking';
import { InventoryManagement } from './components/InventoryManagement';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'menu':
        return <MenuManagement />;
      case 'subscriptions':
        return <SubscriptionPlans />;
      case 'bulk-orders':
        return <BulkOrders />;
      case 'members':
        return <MemberManagement />;
      case 'payments':
        return <PaymentTracking />;
      case 'inventory':
        return <InventoryManagement />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1 ml-64">
          <Header />
          <main className="p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;