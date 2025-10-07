import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { ErrorBoundary } from '../components/ui/error-boundary';
import { DataProvider } from '../state/DataContext';
import Items from './Items';
import ItemDetail from './ItemDetail';
import Stats from './Stats';

function App() {
  return (
    <ErrorBoundary>
      <DataProvider>
        <div className="min-h-screen bg-background">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Items />} />
              <Route path="/items/:id" element={<ItemDetail />} />
              <Route path="/stats" element={<Stats />} />
            </Routes>
          </main>
        </div>
      </DataProvider>
    </ErrorBoundary>
  );
}

export default App;
