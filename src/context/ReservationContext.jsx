import React, { createContext, useContext, useState, useEffect } from 'react';

const ReservationContext = createContext(null);

export const INITIAL_TABLES = [
  { id: 'T-1', number: 'Table 1', capacity: 2, location: 'Courtyard Sigri View', status: 'Available', currentOrderId: null },
  { id: 'T-2', number: 'Table 2', capacity: 2, location: 'Courtyard Sigri View', status: 'Available', currentOrderId: null },
  { id: 'T-3', number: 'Table 3', capacity: 4, location: 'The Saffron Hall', status: 'Occupied', currentOrderId: 'KPMK-2026-8942' },
  { id: 'T-4', number: 'Table 4', capacity: 4, location: 'The Saffron Hall', status: 'Available', currentOrderId: null },
  { id: 'T-5', number: 'Table 5', capacity: 6, location: 'Royal Diwan Alcove', status: 'Reserved', currentOrderId: null },
  { id: 'T-6', number: 'Table 6', capacity: 6, location: 'Royal Diwan Alcove', status: 'Available', currentOrderId: null },
  { id: 'T-7', number: 'Table 7', capacity: 8, location: 'Maharaja Private Banquet', status: 'Available', currentOrderId: null },
  { id: 'T-8', number: 'Table 8', capacity: 10, location: 'Maharaja Private Banquet', status: 'Available', currentOrderId: null }
];

export const INITIAL_RESERVATIONS = [
  {
    id: 'RES-2026-901',
    customerName: 'Maharaja Vikramaditya',
    email: 'vikram@royaldining.com',
    phone: '+91 98111 22334',
    date: new Date().toISOString().split('T')[0],
    timeSlot: '07:30 PM',
    guestCount: 4,
    tableId: 'T-3',
    tableNumber: 'Table 3',
    occasion: 'Anniversary Celebration',
    specialRequests: 'Traditional live sitar performance view and complimentary floral ittar rose welcome.',
    status: 'Seated', // 'Pending' | 'Confirmed' | 'Seated' | 'Completed' | 'Cancelled' | 'No Show'
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'RES-2026-902',
    customerName: 'Rani Gayatri Devi',
    email: 'gayatri@heritage.com',
    phone: '+91 98222 33445',
    date: new Date().toISOString().split('T')[0],
    timeSlot: '08:30 PM',
    guestCount: 6,
    tableId: 'T-5',
    tableNumber: 'Table 5',
    occasion: 'Royal Family Gathering',
    specialRequests: 'Pure silver thali setting and low-spice Awadhi preparations for elders.',
    status: 'Confirmed',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
  },
  {
    id: 'RES-2026-903',
    customerName: 'Devendra Nath',
    email: 'devendra@nathholdings.in',
    phone: '+91 99110 55667',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    timeSlot: '01:00 PM',
    guestCount: 2,
    tableId: null,
    tableNumber: 'Unassigned',
    occasion: 'Business Luncheon',
    specialRequests: 'Quiet alcove suitable for discreet conversation.',
    status: 'Pending',
    createdAt: new Date(Date.now() - 3600000 * 1).toISOString()
  },
  {
    id: 'RES-2026-904',
    customerName: 'Ananya Singhania',
    email: 'ananya@singhania.org',
    phone: '+91 98765 43210',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
    timeSlot: '08:00 PM',
    guestCount: 8,
    tableId: 'T-7',
    tableNumber: 'Table 7',
    occasion: 'Birthday Banquet',
    specialRequests: 'Kesari Shahi Tukda surprise platter with 24K gold foil.',
    status: 'Completed',
    createdAt: new Date(Date.now() - 3600000 * 30).toISOString()
  }
];

export const ReservationProvider = ({ children }) => {
  const [tables, setTables] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_tables');
      return saved ? JSON.parse(saved) : INITIAL_TABLES;
    } catch (e) {
      return INITIAL_TABLES;
    }
  });

  const [reservations, setReservations] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_reservations');
      return saved ? JSON.parse(saved) : INITIAL_RESERVATIONS;
    } catch (e) {
      return INITIAL_RESERVATIONS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_tables', JSON.stringify(tables));
    } catch (e) {
      console.error(e);
    }
  }, [tables]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_reservations', JSON.stringify(reservations));
    } catch (e) {
      console.error(e);
    }
  }, [reservations]);

  /**
   * Double-booking prevention check:
   * Checks if the given table is already booked for that date and time slot (excluding Cancelled/No Show).
   */
  const isTableSlotConflict = (tableId, date, timeSlot, excludeReservationId = null) => {
    if (!tableId) return false;
    return reservations.some(res => {
      if (excludeReservationId && res.id === excludeReservationId) return false;
      if (res.status === 'Cancelled' || res.status === 'No Show') return false;
      return res.tableId === tableId && res.date === date && res.timeSlot === timeSlot;
    });
  };

  /**
   * Customer create reservation
   */
  const createReservation = (bookingData) => {
    const id = `RES-2026-${Math.floor(100 + Math.random() * 900)}`;

    // Attempt auto-assigning an available table that fits the guest count without slot conflict
    const fitTables = tables.filter(t => t.capacity >= Number(bookingData.guestCount));
    let assignedTable = null;

    for (const t of fitTables) {
      if (!isTableSlotConflict(t.id, bookingData.date, bookingData.timeSlot)) {
        assignedTable = t;
        break;
      }
    }

    const newRes = {
      id,
      customerName: bookingData.customerName,
      email: bookingData.email,
      phone: bookingData.phone,
      date: bookingData.date,
      timeSlot: bookingData.timeSlot,
      guestCount: Number(bookingData.guestCount),
      tableId: assignedTable ? assignedTable.id : null,
      tableNumber: assignedTable ? assignedTable.number : 'Unassigned',
      occasion: bookingData.occasion || 'Dining Experience',
      specialRequests: bookingData.specialRequests || '',
      status: 'Confirmed', // Customer bookings confirm directly or pend
      createdAt: new Date().toISOString()
    };

    setReservations(prev => [newRes, ...prev]);

    // If booking is today and within immediate slot, update table status
    if (assignedTable) {
      const todayStr = new Date().toISOString().split('T')[0];
      if (bookingData.date === todayStr) {
        setTables(prev =>
          prev.map(t => (t.id === assignedTable.id ? { ...t, status: 'Reserved' } : t))
        );
      }
    }

    return newRes;
  };

  /**
   * Admin updates status: 'Pending' | 'Confirmed' | 'Seated' | 'Completed' | 'Cancelled' | 'No Show'
   */
  const updateReservationStatus = (id, newStatus) => {
    setReservations(prev =>
      prev.map(res => {
        if (res.id !== id) return res;
        return { ...res, status: newStatus };
      })
    );

    // Sync table state
    const target = reservations.find(r => r.id === id);
    if (target && target.tableId) {
      if (newStatus === 'Seated') {
        setTables(prev => prev.map(t => t.id === target.tableId ? { ...t, status: 'Occupied' } : t));
      } else if (newStatus === 'Completed' || newStatus === 'Cancelled' || newStatus === 'No Show') {
        setTables(prev => prev.map(t => t.id === target.tableId ? { ...t, status: 'Available', currentOrderId: null } : t));
      } else if (newStatus === 'Confirmed') {
        setTables(prev => prev.map(t => t.id === target.tableId ? { ...t, status: 'Reserved' } : t));
      }
    }
  };

  /**
   * Assign or switch table with conflict prevention
   */
  const assignTableToReservation = (reservationId, newTableId) => {
    const res = reservations.find(r => r.id === reservationId);
    if (!res) return { success: false, message: 'Reservation not found' };

    if (newTableId && isTableSlotConflict(newTableId, res.date, res.timeSlot, reservationId)) {
      return {
        success: false,
        message: 'Conflict: Table is already occupied/reserved for this date & time slot!'
      };
    }

    const tableObj = tables.find(t => t.id === newTableId);

    setReservations(prev =>
      prev.map(r => {
        if (r.id !== reservationId) return r;
        return {
          ...r,
          tableId: newTableId || null,
          tableNumber: tableObj ? tableObj.number : 'Unassigned'
        };
      })
    );

    return { success: true, message: `Table successfully assigned to ${tableObj ? tableObj.number : 'Unassigned'}` };
  };

  /**
   * Cancel reservation
   */
  const cancelReservation = (reservationId, reason = 'Customer Cancellation') => {
    updateReservationStatus(reservationId, 'Cancelled');
  };

  /* ---------------- TABLE MANAGEMENT CRUD ---------------- */
  const addTable = (tableData) => {
    const newT = {
      id: `T-${tables.length + 1}`,
      number: tableData.number || `Table ${tables.length + 1}`,
      capacity: Number(tableData.capacity) || 4,
      location: tableData.location || 'The Saffron Hall',
      status: 'Available',
      currentOrderId: null
    };
    setTables(prev => [...prev, newT]);
    return newT;
  };

  const updateTable = (id, fields) => {
    setTables(prev => prev.map(t => t.id === id ? { ...t, ...fields } : t));
  };

  const deleteTable = (id) => {
    setTables(prev => prev.filter(t => t.id !== id));
  };

  const linkDineInOrderToTable = (tableId, orderId) => {
    setTables(prev =>
      prev.map(t => (t.id === tableId ? { ...t, status: 'Occupied', currentOrderId: orderId } : t))
    );
  };

  return (
    <ReservationContext.Provider
      value={{
        tables,
        reservations,
        createReservation,
        updateReservationStatus,
        assignTableToReservation,
        cancelReservation,
        isTableSlotConflict,
        addTable,
        updateTable,
        deleteTable,
        linkDineInOrderToTable
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
};

export const useReservations = () => {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error('useReservations must be used within a ReservationProvider');
  }
  return context;
};
