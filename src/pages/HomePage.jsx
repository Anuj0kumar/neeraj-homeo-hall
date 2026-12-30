import React from 'react';
import { Navbar } from '../components/public/Navbar';
import { Hero } from '../components/public/Hero';
import { ComplianceSection } from '../components/public/ComplianceSection';
import { StockSection } from '../components/public/StockSection';
import { ContactFooter } from '../components/public/ContactFooter';
import { MobileQuickBar } from '../components/public/MobileQuickBar';

export function HomePage({ data }) {
  const inStockCount = data.medicines.filter((m) => m.status === 'In Stock').length;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar shop={data.shop} />
      <main className="flex-1">
        <Hero
          shop={data.shop}
          stockMeta={data.stockMeta}
          medicineCount={data.medicines.length}
          inStockCount={inStockCount}
        />
        <StockSection
          shop={data.shop}
          stockMeta={data.stockMeta}
          medicines={data.medicines}
        />
        <ComplianceSection
          shop={data.shop}
          licence={data.licence}
          pharmacist={data.pharmacist}
        />
        <ContactFooter shop={data.shop} licence={data.licence} />
      </main>
      <MobileQuickBar shop={data.shop} />
    </div>
  );
}
