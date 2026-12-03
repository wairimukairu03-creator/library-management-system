import { useReducer, useState } from 'react';

const initialFormState = {
  space: 'Quiet Study Room A',
  date: '',
  startTime: '09:00',
  endTime: '11:00',
  notes: '',
};

function bookingFormReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return { ...state, [action.field]: action.value };
    case 'RESET':
      return initialFormState;
    default:
      return state;
  }
}

export default function SpaceBookingPage() {
  const [state, dispatch] = useReducer(bookingFormReducer, initialFormState);
  const [submittedBooking, setSubmittedBooking] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    dispatch({
      type: 'UPDATE_FIELD',
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!state.date) {
      setError('Please select a booking date.');
      return;
    }

    if (state.endTime <= state.startTime) {
      setError('End time must be after start time.');
      return;
    }

    setSubmittedBooking({ ...state, id: Date.now() });
    dispatch({ type: 'RESET' });
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Book a Library Space</h1>
        <p className="mt-1 text-sm text-slate-600">
          Reserve a quiet study room, collaboration pod, or computer workstation.
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Select Space
            </label>
            <select
              name="space"
              value={state.space}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
            >
              <option value="Quiet Study Room A">Quiet Study Room A (1-2 people)</option>
              <option value="Quiet Study Room B">Quiet Study Room B (1-2 people)</option>
              <option value="Group Collaboration Pod">Group Collaboration Pod (4-6 people)</option>
              <option value="Research Computer Desk #4">Research Computer Desk #4</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Date</label>
            <input
              type="date"
              name="date"
              required
              value={state.date}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Start Time
              </label>
              <input
                type="time"
                name="startTime"
                required
                value={state.startTime}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                End Time
              </label>
              <input
                type="time"
                name="endTime"
                required
                value={state.endTime}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Notes (Optional)
            </label>
            <textarea
              name="notes"
              rows={2}
              value={state.notes}
              onChange={handleChange}
              placeholder="Any accessibility or equipment requests..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition"
          >
            Confirm Space Booking
          </button>
        </form>
      </div>

      {submittedBooking && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
          <p className="font-bold">Space Booking Request Recorded!</p>
          <p className="mt-1">
            <strong>{submittedBooking.space}</strong> on{' '}
            <strong>{submittedBooking.date}</strong> from{' '}
            <strong>{submittedBooking.startTime}</strong> to{' '}
            <strong>{submittedBooking.endTime}</strong>.
          </p>
        </div>
      )}
    </div>
  );
}
