import { useState } from 'react';
import type { AppTab, Expense, ItineraryEvent, PackingItem } from './types';
import { useSyncedTable } from './hooks/useSyncedTable';
import { MOCK_EVENTS, MOCK_EXPENSES, MOCK_PACKING } from './data/mockData';
import { TRIP_DATES } from './data/dates';
import { ItineraryTab } from './components/ItineraryTab';
import { PackingExpensesTab } from './components/PackingExpensesTab';
import { MapView } from './components/MapView';
import { DiceTab } from './components/DiceTab';
import { BottomNav } from './components/BottomNav';

function App() {
  const [tab, setTab] = useState<AppTab>('itinerary');
  const [selectedDate, setSelectedDate] = useState(TRIP_DATES[0].date);

  const {
    rows: events,
    addRow: addEvent,
    updateRow: updateEvent,
    deleteRow: deleteEvent,
    isCloudConnected,
  } = useSyncedTable<ItineraryEvent>('itinerary_events', 'jp-trip-itinerary-events', MOCK_EVENTS);

  const {
    rows: packing,
    addRow: addPacking,
    updateRow: updatePacking,
    deleteRow: deletePacking,
  } = useSyncedTable<PackingItem>('packing_list', 'jp-trip-packing', MOCK_PACKING);

  const {
    rows: expenses,
    addRow: addExpense,
    deleteRow: deleteExpense,
  } = useSyncedTable<Expense>('expenses', 'jp-trip-expenses', MOCK_EXPENSES);

  return (
    <div className="relative mx-auto flex h-[100dvh] max-w-[480px] flex-col overflow-hidden bg-cream shadow-xl">
      <main className="relative flex-1 overflow-hidden">
        {tab === 'itinerary' && (
          <ItineraryTab
            events={events}
            addEvent={addEvent}
            updateEvent={updateEvent}
            deleteEvent={deleteEvent}
            isCloudConnected={isCloudConnected}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
        )}
        {tab === 'packing-expenses' && (
          <PackingExpensesTab
            packing={packing}
            addPacking={addPacking}
            updatePacking={updatePacking}
            deletePacking={deletePacking}
            expenses={expenses}
            addExpense={addExpense}
            deleteExpense={deleteExpense}
          />
        )}
        {tab === 'map' && <MapView events={events} selectedDate={selectedDate} onSelectDate={setSelectedDate} />}
        {tab === 'dice' && <DiceTab />}
      </main>

      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}

export default App;
