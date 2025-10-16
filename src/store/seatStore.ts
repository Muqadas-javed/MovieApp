import { create } from 'zustand';

type Seat = {
    id: number;
    label: string;
    status: 'available' | 'booked';
    selected?: boolean;
};

interface SeatStore {
    seats: Seat[];
    toggleSeat: (id: number) => void;
}

const generateSeats = (): Seat[] => {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
    const seats: Seat[] = [];
    let id = 1;
    rows.forEach((row) => {
        for (let i = 1; i <= 8; i++) {
            seats.push({
                id: id++,
                label: `${row}${i}`,
                status: Math.random() < 0.2 ? 'booked' : 'available',
                selected: false,
            });
        }
    });
    return seats;
};

export const useSeatStore = create<SeatStore>((set) => ({
    seats: generateSeats(),
    toggleSeat: (id) =>
        set((state) => ({
            seats: state.seats.map((seat) =>
                seat.id === id && seat.status !== 'booked'
                    ? { ...seat, selected: !seat.selected }
                    : seat
            ),
        })),
}));
