import React, { useState } from 'react';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AdminLayout } from '../components/admin/AdminLayout';
import { StockManagerTab } from '../components/admin/StockManagerTab';
import { LicenceManagerTab } from '../components/admin/LicenceManagerTab';
import { PharmacistManagerTab } from '../components/admin/PharmacistManagerTab';
import { ShopManagerTab } from '../components/admin/ShopManagerTab';
import { storageService } from '../services/storage';

export function AdminPage({ data, actions, notify }) {
  const [authenticated, setAuthenticated] = useState(() => storageService.isAuthenticated());
  const [activeTab, setActiveTab] = useState('stock');

  const handleLogout = () => {
    storageService.logout();
    setAuthenticated(false);
    notify('Signed out of Admin Panel.');
  };

  const handleResetDemo = () => {
    const confirmed = window.confirm(
      'Reset all shop details, licence info, pharmacist profile, and weekly stock back to the default sample data?'
    );
    if (!confirmed) return;
    const res = actions.resetDemoData();
    if (res?.ok) {
      notify('All data reset to initial sample defaults.');
    } else {
      notify(res?.error || 'Could not reset data.', 'error');
    }
  };

  if (!authenticated) {
    return (
      <AdminLogin
        shop={data.shop}
        onSuccess={() => {
          setAuthenticated(true);
          notify('Welcome back! Signed in to Admin Panel.');
        }}
      />
    );
  }

  return (
    <AdminLayout
      shop={data.shop}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onLogout={handleLogout}
      onResetDemo={handleResetDemo}
    >
      {activeTab === 'stock' && (
        <StockManagerTab
          stockMeta={data.stockMeta}
          medicines={data.medicines}
          onSaveMeta={actions.saveStockMeta}
          onAddMedicine={actions.addMedicine}
          onUpdateMedicine={actions.updateMedicine}
          onDeleteMedicine={actions.deleteMedicine}
          onBulkImport={actions.bulkImportMedicines}
          notify={notify}
        />
      )}
      {activeTab === 'licence' && (
        <LicenceManagerTab
          shop={data.shop}
          licence={data.licence}
          onSave={actions.saveLicenceInfo}
          notify={notify}
        />
      )}
      {activeTab === 'pharmacist' && (
        <PharmacistManagerTab
          pharmacist={data.pharmacist}
          onSave={actions.savePharmacistInfo}
          notify={notify}
        />
      )}
      {activeTab === 'shop' && (
        <ShopManagerTab
          shop={data.shop}
          onSave={actions.saveShopInfo}
          notify={notify}
        />
      )}
    </AdminLayout>
  );
}
