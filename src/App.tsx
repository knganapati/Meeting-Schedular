import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User as UserIcon, 
  CheckCircle, 
  ChevronRight, 
  ChevronLeft,
  Globe,
  Mail,
  Locate,
  Video,
  ExternalLink
} from 'lucide-react';

// --- Types ---

type Step = 'date' | 'time' | 'form' | 'confirmation';

interface BookingData {
  date: Date | null;
  time: string | null;
  timezone: string;
  firstName: string;
  surname: string;
  email: string;
}

// --- Constants ---

const TIMEZONES = [
  { label: 'UTC+05:00 (Pakistan/Yekaterinburg)', value: 'UTC+05:00' },
  { label: 'UTC+05:30 (India/Sri Lanka)', value: 'UTC+05:30' },
  { label: 'UTC+06:00 (Bangladesh/Omsk)', value: 'UTC+06:00' },
  { label: 'UTC+07:00 (Thailand/Vietnam/Jakarta)', value: 'UTC+07:00' },
];

const WORKING_HOURS = {
  start: 13, // 1 PM
  end: 20,   // 8 PM
};

// --- Mock Data / Helpers ---

const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month + 1, 0).getDate();
};

const getFirstDayOfMonth = (year: number, month: number) => {
  return new Date(year, month, 1).getDay();
};

// --- Components ---

const ProgressIndicator = ({ currentStep }: { currentStep: Step }) => {
  const steps: Step[] = ['date', 'time', 'form', 'confirmation'];
  const currentIndex = steps.indexOf(currentStep);
  
  if (currentStep === 'confirmation') return null;

  return (
    <div className="flex items-center gap-2 mb-8 justify-center">
      {steps.slice(0, -1).map((step, index) => (
        <React.Fragment key={step}>
          <div 
            className={`h-2 w-12 rounded-full transition-all duration-500 ${
              index <= currentIndex ? 'bg-primary' : 'bg-navy-700'
            }`}
          />
        </React.Fragment>
      ))}
    </div>
  );
};

export default function App() {
  const [step, setStep] = useState<Step>('date');
  const [booking, setBooking] = useState<BookingData>({
    date: null,
    time: null,
    timezone: 'UTC+05:30',
    firstName: '',
    surname: '',
    email: '',
  });

  const [currentMonth, setCurrentMonth] = useState(2); // March (0-indexed)
  const [currentYear, setCurrentYear] = useState(2026);

  const [loading, setLoading] = useState(false);

  const handleDateSelect = (day: number) => {
    const selectedDate = new Date(currentYear, currentMonth, day);
    setBooking({ ...booking, date: selectedDate });
    setStep('time');
  };

  const handleTimeSelect = (time: string) => {
    setBooking({ ...booking, time });
    setStep('form');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...booking,
          date: booking.date?.toISOString()
        })
      });
      
      if (response.ok) {
        setStep('confirmation');
      } else {
        alert('Booking failed. Please try again.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('Could not connect to the server. Making sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const getTimeOffset = (tz: string) => {
    const hours = parseInt(tz.substring(4, 7));
    const mins = parseInt(tz.substring(8, 10)) || 0;
    return hours + (mins / 60);
  };

  const getShiftedSlots = () => {
    const baseOffset = 5.5; // IST
    const currentOffset = getTimeOffset(booking.timezone);
    const shift = currentOffset - baseOffset;
    
    const slots = [];
    for (let hour = WORKING_HOURS.start; hour < WORKING_HOURS.end; hour++) {
      for (let min of [0, 15, 30, 45]) {
        let totalMins = (hour * 60) + min + (shift * 60);
        let h = Math.floor(totalMins / 60) % 24;
        let m = Math.floor(totalMins % 60);
        slots.push(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`);
      }
    }
    return slots;
  };

  return (
    <div className="min-h-screen bg-navy-900 text-white p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <CalendarIcon className="text-black" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Climatiq <span className="text-primary">x</span> Tese</h1>
              <p className="text-xs text-white/40 uppercase tracking-widest font-semibold font-outfit">Meeting Scheduler</p>
            </div>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-sm font-medium text-white/60">Booking with</p>
            <p className="text-sm font-bold">K N Ganapati</p>
          </div>
        </header>

        <ProgressIndicator currentStep={step} />

        <main className="glass-panel rounded-3xl overflow-hidden shadow-2xl relative">
          <AnimatePresence mode="wait">
            {step === 'date' && (
              <motion.div
                key="date"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-8"
              >
                <div className="flex flex-col md:flex-row gap-12">
                  <div className="md:w-1/3">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-4 uppercase tracking-wider">Step 01</span>
                    <h2 className="text-3xl font-bold mb-4">Select a Date</h2>
                    <p className="text-white/60 text-sm leading-relaxed mb-6">
                      Choose a day that works best for our synchronization. We primarily sync during business hours.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-sm text-white/80">
                        <Clock size={16} className="text-primary" />
                        <span>15 min duration</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-white/80">
                        <Video size={16} className="text-primary" />
                        <span>Google Meet</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1">
                    <Calendar 
                      month={currentMonth} 
                      year={currentYear} 
                      selectedDate={booking.date}
                      onSelect={handleDateSelect}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'time' && (
              <motion.div
                key="time"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-8"
              >
                <div className="flex flex-col md:flex-row gap-12">
                  <div className="md:w-1/3">
                    <button 
                      onClick={() => setStep('date')}
                      className="flex items-center gap-2 text-white/40 hover:text-primary transition-colors mb-6 text-sm font-semibold"
                    >
                      <ChevronLeft size={16} />
                      Back to Calendar
                    </button>
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-4 uppercase tracking-wider">Step 02</span>
                    <h2 className="text-3xl font-bold mb-4">Pick a Time</h2>
                    <p className="text-white/60 text-sm mb-6">
                      Available slots for {booking.date?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.
                    </p>
                    
                    <div className="mb-8">
                      <label className="text-xs font-bold text-white/40 mb-2 block uppercase tracking-wide">Timezone</label>
                      <div className="relative">
                        <select 
                          value={booking.timezone}
                          onChange={(e) => setBooking({...booking, timezone: e.target.value})}
                          className="w-full bg-navy-800 border border-white/10 rounded-xl p-3 text-sm appearance-none focus:outline-none focus:border-primary transition-all"
                        >
                          {TIMEZONES.map(tz => (
                            <option key={tz.value} value={tz.value}>{tz.label}</option>
                          ))}
                        </select>
                        <Globe size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                      {getShiftedSlots().map(time => (
                        <button
                          key={time}
                          onClick={() => handleTimeSelect(time)}
                          className="p-4 rounded-xl border border-white/5 bg-white/5 hover:border-primary hover:bg-primary/5 transition-all text-sm font-medium text-center group"
                        >
                          <span className="group-hover:text-primary transition-colors">{time}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'form' && (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-8 md:p-12"
              >
                <div className="max-w-md mx-auto">
                    <button 
                      onClick={() => setStep('time')}
                      className="flex items-center gap-2 text-white/40 hover:text-primary transition-colors mb-8 text-sm font-semibold"
                    >
                      <ChevronLeft size={16} />
                      Choose a different time
                    </button>
                    <h2 className="text-3xl font-bold mb-2">Enter your details</h2>
                    <p className="text-white/60 mb-8">Confirming your booking for {booking.time} on {booking.date?.toDateString()} ({booking.timezone}).</p>
                    
                    <form onSubmit={handleFormSubmit} className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-white/60">First Name</label>
                          <input 
                            required
                            type="text"
                            placeholder="Alex"
                            className="input-field w-full"
                            value={booking.firstName}
                            onChange={(e) => setBooking({...booking, firstName: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-white/60">Surname</label>
                          <input 
                            required
                            type="text"
                            placeholder="Morgan"
                            className="input-field w-full"
                            value={booking.surname}
                            onChange={(e) => setBooking({...booking, surname: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-white/60">Email Address</label>
                        <div className="relative">
                          <input 
                            required
                            type="email"
                            placeholder="alex@company.com"
                            className="input-field w-full pl-10"
                            value={booking.email}
                            onChange={(e) => setBooking({...booking, email: e.target.value})}
                          />
                          <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                        </div>
                      </div>
                      
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 mb-8">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                          <Video size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Meeting Location</p>
                          <p className="text-sm font-semibold">Google Meet</p>
                        </div>
                      </div>

                      <button 
                        type="submit" 
                        disabled={loading}
                        className={`btn-primary w-full py-4 text-lg flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                      >
                        {loading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          'Confirm Booking'
                        )}
                      </button>
                    </form>
                </div>
              </motion.div>
            )}

            {step === 'confirmation' && (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8 md:p-12 relative overflow-hidden"
              >
                {/* Decorative background particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 100, x: Math.random() * 800 }}
                      animate={{ opacity: [0, 1, 0], y: -200 }}
                      transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: i * 0.5 }}
                      className="absolute w-2 h-2 bg-primary/20 rounded-full"
                    />
                  ))}
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 relative">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 10, stiffness: 200, delay: 0.2 }}
                      className="bg-primary rounded-full p-4"
                    >
                      <CheckCircle className="text-black" size={40} />
                    </motion.div>
                  </div>
                  
                  <h2 className="text-4xl font-extrabold mb-4">Meeting Confirmed!</h2>
                  <p className="text-white/60 max-w-sm mx-auto mb-10 leading-relaxed">
                    Great! You're all set. A calendar invitation has been sent to <span className="text-white font-semibold">{booking.email}</span>.
                  </p>

                  <div className="max-w-md mx-auto p-8 rounded-3xl bg-white/5 border border-white/10 text-left space-y-6 mb-12 relative z-10">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-navy-700 rounded-2xl">
                        <CalendarIcon className="text-primary" size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Date & Time</p>
                        <p className="text-lg font-bold">{booking.date?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                        <p className="text-white/60">{booking.time} ({booking.timezone})</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-navy-700 rounded-2xl">
                        <Video className="text-primary" size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Location</p>
                        <p className="text-lg font-bold">Google Meet</p>
                        <p className="text-primary text-sm font-medium flex items-center gap-1">Link will be in the email <ExternalLink size={12} /></p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-navy-800/50 border border-white/5 rounded-3xl p-6 text-left mb-12">
                    <div className="flex items-center gap-3 mb-6">
                      <Mail size={18} className="text-white/40" />
                      <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Email Simulation</h3>
                      <div className="h-[1px] flex-1 bg-white/5" />
                    </div>
                    
                    <div className="bg-[#1C1F2B] rounded-2xl p-6 shadow-lg">
                      <div className="mb-4">
                         <p className="text-xs font-bold text-white/20 mb-1 uppercase tracking-tight">To: {booking.email}</p>
                         <h4 className="text-lg font-bold">Confirmed: Sync with Sushil Kumar</h4>
                      </div>
                      <p className="text-sm text-white/60 mb-6 leading-relaxed">
                        Hi {booking.firstName}, your meeting is confirmed. We've added it to your calendar.
                      </p>
                      <div className="flex flex-wrap gap-2 mb-8">
                        <button className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg text-primary text-xs font-bold uppercase tracking-wider">Reschedule</button>
                        <button className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs font-bold uppercase tracking-wider">Cancel</button>
                      </div>
                      <div className="text-[10px] text-white/10 uppercase font-black tracking-[0.2em] border-t border-white/5 pt-4">
                        Powered by Climatiq x Tese
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setStep('date')}
                    className="text-white/40 hover:text-primary transition-all text-sm font-bold underline underline-offset-8 decoration-white/10"
                  >
                    Schedule another synchronization
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-12 text-center text-white/20 text-xs font-semibold tracking-widest uppercase pb-12">
          &copy; 2026 Climatiq x Tese Assessment • Secure Booking
        </footer>
      </div>
    </div>
  );
}

// --- Sub-components (could be in separate files) ---

function Calendar({ month, year, selectedDate, onSelect }: { month: number, year: number, selectedDate: Date | null, onSelect: (day: number) => void }) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  
  const today = new Date();
  
  const isPast = (day: number) => {
    const d = new Date(year, month, day);
    // Set hours to 0 to compare dates accurately
    const todayCopy = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return d < todayCopy;
  };

  const isWeekend = (day: number) => {
    const d = new Date(year, month, day);
    const dayOfWeek = d.getDay();
    return dayOfWeek === 0 || dayOfWeek === 6; // Sunday or Saturday
  };

  const isSelected = (day: number) => {
    return selectedDate?.getDate() === day && selectedDate?.getMonth() === month && selectedDate?.getFullYear() === year;
  };

  return (
    <div className="bg-navy-800 rounded-2xl border border-white/5 p-6 shadow-xl">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-lg font-bold">March 2026</h3>
        <div className="flex gap-2">
          <button disabled className="p-2 rounded-lg bg-navy-700 text-white/20 cursor-not-allowed"><ChevronLeft size={18} /></button>
          <button disabled className="p-2 rounded-lg bg-navy-700 text-white/20 cursor-not-allowed"><ChevronRight size={18} /></button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'].map(day => (
          <div key={day} className="text-center text-[10px] font-bold text-white/30 uppercase tracking-widest">{day}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {blanks.map(i => <div key={`blank-${i}`} />)}
        {days.map(day => {
          const disabled = isPast(day) || isWeekend(day);
          return (
            <button
              key={day}
              disabled={disabled}
              onClick={() => onSelect(day)}
              className={`
                aspect-square rounded-xl text-sm font-semibold transition-all relative group
                ${disabled ? 'text-white/10 cursor-not-allowed' : 'hover:bg-primary/20 hover:text-white'}
                ${isSelected(day) ? 'bg-primary text-black' : 'bg-white/5'}
              `}
            >
              {day}
              {day === today.getDate() && !isSelected(day) && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex gap-4 text-[11px] text-white/40">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-primary" /> <span>Available</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-white/5" /> <span>Unavailable</span>
        </div>
      </div>
    </div>
  );
}

function generateTimeSlots() {
  const slots = [];
  for (let hour = WORKING_HOURS.start; hour < WORKING_HOURS.end; hour++) {
    for (let min of ['00', '15', '30', '45']) {
      slots.push(`${hour}:${min}`);
    }
  }
  return slots;
}
