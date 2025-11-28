import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card } from '@/components/ui/card';
import { Calendar as CalendarIcon, Clock, MapPin, Phone, Mail, Check, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { jade, gold } from '@/data/mockData';

interface TestDriveSchedulerProps {
  isOpen?: boolean;
  onClose?: () => void;
  car?: {
    make: string;
    model: string;
    year: number;
    dealer: {
      name: string;
      phone: string;
      email: string;
    };
    location: string;
  };
}

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
];

const salespeople = [
  { id: 'any', name: "No Preference", email: 'team@dealership.com' },
  { id: '1', name: 'Sarah Johnson', email: 'sarah@dealership.com' },
  { id: '2', name: 'Mike Chen', email: 'mike@dealership.com' },
  { id: '3', name: 'Emily Rodriguez', email: 'emily@dealership.com' },
  { id: '4', name: 'David Kim', email: 'david@dealership.com' },
];

export default function TestDriveScheduler({
  isOpen = true,
  onClose = () => {},
  car = {
    make: 'Tesla',
    model: 'Model S Plaid',
    year: 2024,
    dealer: {
      name: 'Tesla San Francisco',
      phone: '(415) 555-0123',
      email: 'sf@tesla.com'
    },
    location: 'San Francisco, CA'
  }
}: TestDriveSchedulerProps) {
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = React.useState<string>('');
  const [selectedSalesperson, setSelectedSalesperson] = React.useState<string>('any');
  const [isConfirmed, setIsConfirmed] = React.useState(false);

  const handleSchedule = () => {
    setIsConfirmed(true);
    setTimeout(() => {
      onClose();
      setIsConfirmed(false);
      setSelectedTime('');
      setSelectedSalesperson('any');
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-neutral-900 border-neutral-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Schedule Test Drive
          </DialogTitle>
          <DialogDescription className="text-neutral-400">
            Book your test drive for the {car.year} {car.make} {car.model}
          </DialogDescription>
        </DialogHeader>

        {!isConfirmed ? (
          <div className="space-y-6 mt-4">
            {/* Dealer Info */}
            <Card className="bg-neutral-800/50 border-neutral-700 p-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${jade}20` }}
                  >
                    <MapPin className="w-4 h-4" style={{ color: jade }} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{car.dealer.name}</div>
                    <div className="text-xs text-neutral-400">{car.location}</div>
                  </div>
                </div>
                <div className="flex gap-4 text-xs">
                  <div className="flex items-center gap-1 text-neutral-400">
                    <Phone className="w-3 h-3" />
                    {car.dealer.phone}
                  </div>
                  <div className="flex items-center gap-1 text-neutral-400">
                    <Mail className="w-3 h-3" />
                    {car.dealer.email}
                  </div>
                </div>
              </div>
            </Card>

            {/* Calendar */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CalendarIcon className="w-4 h-4" style={{ color: jade }} />
                <h3 className="text-sm font-semibold">Select Date</h3>
              </div>
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date() || date.getDay() === 0}
                  className="rounded-lg border border-neutral-800 bg-neutral-800/30"
                  classNames={{
                    months: "text-white",
                    month: "space-y-4",
                    caption: "flex justify-center pt-1 relative items-center text-white",
                    caption_label: "text-sm font-medium",
                    nav: "space-x-1 flex items-center",
                    nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
                    nav_button_previous: "absolute left-1",
                    nav_button_next: "absolute right-1",
                    table: "w-full border-collapse space-y-1",
                    head_row: "flex",
                    head_cell: "text-neutral-400 rounded-md w-9 font-normal text-[0.8rem]",
                    row: "flex w-full mt-2",
                    cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-neutral-800 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                    day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-neutral-700 rounded-md",
                    day_selected: `bg-[${jade}] text-white hover:bg-[${jade}] hover:text-white focus:bg-[${jade}] focus:text-white`,
                    day_today: "bg-neutral-700 text-white",
                    day_outside: "text-neutral-600 opacity-50",
                    day_disabled: "text-neutral-600 opacity-50",
                    day_hidden: "invisible",
                  }}
                />
              </div>
            </div>

            {/* Time Slots */}
            {selectedDate && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4" style={{ color: jade }} />
                  <h3 className="text-sm font-semibold">Select Time</h3>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((time) => (
                    <Button
                      key={time}
                      variant="outline"
                      className={`h-10 text-sm transition-all duration-200 ${
                        selectedTime === time
                          ? 'border-2'
                          : 'border border-neutral-700 hover:border-neutral-600'
                      }`}
                      style={
                        selectedTime === time
                          ? {
                              borderColor: jade,
                              backgroundColor: `${jade}20`,
                              color: jade,
                            }
                          : {
                              backgroundColor: 'transparent',
                              color: 'white',
                            }
                      }
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Salesperson Selection */}
            {selectedDate && selectedTime && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <User className="w-4 h-4" style={{ color: gold }} />
                  <h3 className="text-sm font-semibold">Select Salesperson</h3>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {salespeople.map((person) => (
                    <Button
                      key={person.id}
                      variant="outline"
                      className={`h-14 text-left justify-start transition-all duration-200 ${
                        selectedSalesperson === person.id
                          ? 'border-2'
                          : 'border border-neutral-700 hover:border-neutral-600'
                      }`}
                      style={
                        selectedSalesperson === person.id
                          ? {
                              borderColor: gold,
                              backgroundColor: `${gold}20`,
                              color: 'white',
                              boxShadow: `0 0 15px ${gold}30`,
                            }
                          : {
                              backgroundColor: 'transparent',
                              color: 'white',
                            }
                      }
                      onClick={() => setSelectedSalesperson(person.id)}
                    >
                      <div className="flex items-center gap-3 w-full">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{
                            backgroundColor: selectedSalesperson === person.id ? `${gold}30` : `${jade}20`,
                          }}
                        >
                          <User className="w-5 h-5" style={{ color: selectedSalesperson === person.id ? gold : jade }} />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-sm">{person.name}</div>
                          <div className="text-xs text-neutral-400">{person.email}</div>
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Schedule Button */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                className="flex-1 h-12 rounded-full border-neutral-700 text-white hover:bg-neutral-800"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                disabled={!selectedDate || !selectedTime}
                className="flex-[2] h-12 rounded-full text-base font-medium bg-gradient-to-br from-emerald-400 via-emerald-500 to-green-600 shadow-[0_8px_32px_rgba(0,168,107,0.4)] hover:shadow-[0_12px_48px_rgba(0,168,107,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-emerald-300/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{ color: 'white' }}
                onClick={handleSchedule}
              >
                <CalendarIcon className="w-5 h-5 mr-2" />
                Confirm Test Drive
              </Button>
            </div>
          </div>
        ) : (
          <div className="py-12 text-center space-y-4">
            <div
              className="w-20 h-20 rounded-full mx-auto flex items-center justify-center"
              style={{ backgroundColor: `${jade}20` }}
            >
              <Check className="w-10 h-10" style={{ color: jade }} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Test Drive Scheduled!</h3>
              <p className="text-neutral-400">
                {selectedDate?.toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                })} at {selectedTime}
              </p>
              <p className="text-sm text-neutral-500 mt-2">
                with {salespeople.find(p => p.id === selectedSalesperson)?.name}
              </p>
            </div>
            <Badge
              className="text-sm px-4 py-2"
              style={{
                backgroundColor: `${jade}20`,
                color: jade,
                border: `1px solid ${jade}40`,
              }}
            >
              Confirmation sent to your email
            </Badge>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
