import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import {
  Clock,
  Calendar as CalendarIcon,
  Plus,
  Trash2,
  CheckCircle2,
  Lock,
  Sparkles,
} from 'lucide-react';

export const AvailabilityManagementPage: React.FC = () => {
  const {
    currentProvider,
    addProviderSlot,
    removeProviderSlot,
    toggleProviderWorkingDay,
  } = useDemo();

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  // Slot editor state
  const [selectedDate, setSelectedDate] = useState<string>('2027-01-07');
  const [newTime, setNewTime] = useState<string>('16:00');

  const currentSlotsForDate = currentProvider.availableSlots[selectedDate] || [];
  const bookedSlotsForDate = currentProvider.bookedSlots[selectedDate] || [];

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTime) return;
    addProviderSlot(currentProvider.id, selectedDate, newTime);
  };

  const handleRemoveSlot = (time: string) => {
    removeProviderSlot(currentProvider.id, selectedDate, time);
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Calendar &amp; Capacity
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Availability Management
        </h1>
        <p className="text-xs text-[#747E68]">
          Manage your weekly working days and appointment slots for the public No Empty Cup directory.
        </p>
      </div>

      {/* 15.2 Weekly Working Days Toggle */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
        <div>
          <h2 className="font-serif text-xl font-normal text-[#243B32]">
            Standard Studio Working Days
          </h2>
          <p className="text-xs text-[#747E68]">
            Click days to toggle active studio days for {currentProvider.name}.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
          {daysOfWeek.map((day) => {
            const isActive = currentProvider.workingDays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => toggleProviderWorkingDay(currentProvider.id, day)}
                className={`p-3 rounded-xl text-xs font-semibold flex flex-col items-center justify-center space-y-1 transition-all border ${
                  isActive
                    ? 'bg-[#243B32] text-white border-[#243B32] shadow-sm'
                    : 'bg-[#F7F5EF] text-[#A6B19E] border-[#EFECE3] hover:bg-[#EFECE3]'
                }`}
              >
                <span>{day.slice(0, 3)}</span>
                <span className="text-[10px] font-normal opacity-80">
                  {isActive ? 'Active' : 'Closed'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 15.2 Date Specific Slots Manager */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6">
        <div>
          <h2 className="font-serif text-xl font-normal text-[#243B32]">
            Daily Appointment Slots
          </h2>
          <p className="text-xs text-[#747E68]">
            Add or remove appointment booking times for specific calendar dates.
          </p>
        </div>

        {/* Date Selector & Add Slot Form */}
        <div className="p-4 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] flex flex-col sm:flex-row items-stretch sm:items-end gap-4">
          <div className="flex-1">
            <label className="block text-[11px] font-semibold uppercase text-[#747E68] mb-1">
              Select Calendar Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2.5 bg-white rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-[#747E68] mb-1">
              Slot Time
            </label>
            <input
              type="time"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              className="px-4 py-2.5 bg-white rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
            />
          </div>

          <button
            type="button"
            onClick={handleAddSlot}
            className="px-6 py-2.5 bg-[#243B32] hover:bg-[#30332E] text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm flex items-center justify-center space-x-1"
          >
            <Plus className="w-4 h-4" />
            <span>Add Slot</span>
          </button>
        </div>

        {/* Current Slots on this Date */}
        <div className="space-y-3">
          <h3 className="text-xs uppercase font-bold text-[#747E68]">
            Active Slots on {selectedDate} ({currentSlotsForDate.length} slots)
          </h3>

          {currentSlotsForDate.length === 0 ? (
            <p className="text-xs text-[#747E68] italic p-6 bg-[#F7F5EF] rounded-xl text-center">
              No slots scheduled on {selectedDate}. Use the form above to add a time slot.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {currentSlotsForDate.map((time) => {
                const isBooked = bookedSlotsForDate.includes(time);
                return (
                  <div
                    key={time}
                    className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                      isBooked
                        ? 'bg-amber-50 border-amber-200 text-amber-900'
                        : 'bg-white border-[#EFECE3] text-[#243B32] shadow-sm'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3.5 h-3.5 text-[#C8A995]" />
                      <span className="font-semibold text-xs">{time}</span>
                    </div>

                    {isBooked ? (
                      <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded font-bold uppercase flex items-center space-x-1">
                        <Lock className="w-2.5 h-2.5" />
                        <span>Booked</span>
                      </span>
                    ) : (
                      <button
                        onClick={() => handleRemoveSlot(time)}
                        className="text-rose-600 hover:text-rose-800 p-1"
                        title="Remove slot"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900">
          <strong>Instant Synchronization:</strong> Adding a slot immediately makes it visible on your public practitioner profile. Members can reserve it until booked.
        </div>
      </div>
    </div>
  );
};
