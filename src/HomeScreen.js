import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebaseConfig';
import DriverMap from './components/DriverMap';
import { BACKEND_URL } from './config';
import { io } from 'socket.io-client';

export default function HomeScreen({ user, onSignOut }) {
  const [isOnline, setIsOnline] = useState(false);
  const [incomingRide, setIncomingRide] = useState(null);
  const [activeRide, setActiveRide] = useState(null);
  const [earnings, setEarnings] = useState(0);
  const [tripsCompleted, setTripsCompleted] = useState(0);

  const driverName = user?.fullName || 'Joseph Moseti';
  const vehicleInfo =
    user?.vehicleType && user?.licensePlate
      ? `${user.vehicleType} • ${user.licensePlate.toUpperCase()}`
      : 'Mira • KDZ 037D';

  const notify = (title, message) => {
    if (Platform.OS === 'web') {
      window.alert(`${title}: ${message}`);
    } else {
      Alert.alert(title, message);
    }
  };
const socketRef = useRef(null);

  useEffect(() => {
    if (!isOnline) {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      return;
    }

    const socket = io(BACKEND_URL, {
      transports: ['websocket', 'polling'],
    });
    socketRef.current = socket;

    socket.on('connect', () => {
      socket.emit('driver_online', {
        driverId: user?.id || user?.uid || 'driver_demo',
        name: driverName,
        vehicle: vehicleInfo,
      });
    });

    socket.on('new_ride_request', (ride) => {
      setIncomingRide(ride);
      notify('New Ride Request', `${ride.pickup || 'Pickup'} → ${ride.dropoff || 'Dropoff'}`);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [isOnline]);
  // Listen for live pending ride requests when driver is Online
  useEffect(() => {
    if (!isOnline || activeRide) {
      setIncomingRide(null);
      return;
    }

    const q = query(collection(db, 'rides'), where('status', '==', 'pending'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const rideDoc = snapshot.docs[0];
          setIncomingRide({ id: rideDoc.id, ...rideDoc.data() });
        } else {
          setIncomingRide(null);
        }
      },
      (error) => {
        console.warn('Ride listener warning:', error.message);
      }
    );

    return () => unsubscribe();
  }, [isOnline, activeRide]);
// Sync driver online status & location to Node/Redis backend
  useEffect(() => {
    const syncDriverStatus = async () => {
      try {
        await fetch(`${BACKEND_URL}/api/drivers/status`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            driverId: user?.phoneNumber || 'driver_1',
            name: driverName,
            vehicle: vehicleInfo,
            isOnline,
            lat: -1.2248, // Mwiki, Nairobi default
            lng: 36.9355,
          }),
        });
      } catch (err) {
        console.warn('Backend status sync skipped:', err.message);
      }
    };

    syncDriverStatus();
  }, [isOnline]);
  // Create a test ride request so you can test the full trip flow immediately
  const handleSimulateRide = async () => {
    const sampleRide = {
      passengerName: 'Grace Wanjiku',
      pickup: 'Mwiki Stage, Kasarani',
      dropoff: 'TRM Drive, Thika Road',
      distanceKm: 4.8,
      fare: 350,
      paymentMethod: 'M-Pesa',
      status: 'pending',
      createdAt: serverTimestamp(),
    };

    try {
      const docRef = await addDoc(collection(db, 'rides'), sampleRide);
      setIncomingRide({ id: docRef.id, ...sampleRide });
    } catch (error) {
      // Local fallback if Firestore rules block writes
      setIncomingRide({ id: `local-${Date.now()}`, ...sampleRide });
    }
  };

  const handleAcceptRide = async () => {
    if (!incomingRide) return;
    const accepted = { ...incomingRide, status: 'accepted' };
    setActiveRide(accepted);
    setIncomingRide(null);

    try {
      if (!String(accepted.id).startsWith('local-')) {
        await updateDoc(doc(db, 'rides', accepted.id), {
          status: 'accepted',
          driverName,
          driverPhone: user?.phoneNumber || '+254757468612',
        });
      }
    } catch (error) {
      console.warn('Accept update warning:', error.message);
    }
  };

  const handleAdvanceTrip = async () => {
    if (!activeRide) return;

    if (activeRide.status === 'accepted') {
      setActiveRide({ ...activeRide, status: 'in_progress' });
      try {
        if (!String(activeRide.id).startsWith('local-')) {
          await updateDoc(doc(db, 'rides', activeRide.id), { status: 'in_progress' });
        }
      } catch (e) {}
      return;
    }

    // Complete trip & add fare to earnings
    const fareEarned = Number(activeRide.fare) || 350;
    try {
      if (!String(activeRide.id).startsWith('local-')) {
        await updateDoc(doc(db, 'rides', activeRide.id), {
          status: 'completed',
          completedAt: serverTimestamp(),
        });
      }
    } catch (e) {}

    setEarnings((prev) => prev + fareEarned);
    setTripsCompleted((prev) => prev + 1);
    setActiveRide(null);
    notify('Trip Completed', 'You earned KES ' + fareEarned + ' (' + (activeRide.paymentMethod || 'M-Pesa') + ').');
  };

  const handleSignOut = () => {
    if (onSignOut) {
      onSignOut();
    } else if (Platform.OS === 'web') {
      window.location.reload();
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Top Bar */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {driverName}</Text>
          <Text style={styles.vehicleText}>{vehicleInfo}</Text>
        </View>
        <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
{/* Live Nairobi Driver Map */}
      <View style={styles.mapContainer}>
<DriverMap latitude={-1.2244} longitude={36.9125} />
      </View>
      {/* Online / Offline Status Card */}
      <View style={styles.statusCard}>
        <View>
          <Text style={styles.statusLabel}>Driver Status</Text>
          <Text style={[styles.statusValue, { color: isOnline ? '#22c55e' : '#94a3b8' }]}>
            {isOnline ? '● Online — Ready for rides' : '○ Offline'}
          </Text>
        </View>
        <Switch
          value={isOnline}
          onValueChange={(val) => {
            setIsOnline(val);
            if (!val) setIncomingRide(null);
          }}
          trackColor={{ false: '#334155', true: '#06b6d4' }}
          thumbColor="#ffffff"
        />
      </View>

      {/* Today's Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>KES {earnings}</Text>
          <Text style={styles.statLabel}>Today's Earnings</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{tripsCompleted}</Text>
          <Text style={styles.statLabel}>Completed Trips</Text>
        </View>
      </View>

      {/* Active Trip Card */}
      {activeRide && (
        <View style={styles.rideCard}>
          <Text style={styles.badgeActive}>
            {activeRide.status === 'accepted' ? 'HEADING TO PICKUP' : 'TRIP IN PROGRESS'}
          </Text>
          <Text style={styles.passengerName}>{activeRide.passengerName}</Text>
          <Text style={styles.routeText}>Pickup: {activeRide.pickup}</Text>
          <Text style={styles.routeText}>Drop-off: {activeRide.dropoff}</Text>
          <Text style={styles.fareText}>
            Fare: KES {activeRide.fare} ({activeRide.paymentMethod || 'M-Pesa'})
          </Text>

          <TouchableOpacity style={styles.primaryBtn} onPress={handleAdvanceTrip}>
            <Text style={styles.primaryBtnText}>
              {activeRide.status === 'accepted' ? 'Start Trip' : 'Complete Trip & Collect'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Incoming Ride Request Card */}
      {!activeRide && incomingRide && (
        <View style={styles.rideCard}>
          <Text style={styles.badgeIncoming}>NEW RIDE REQUEST</Text>
          <Text style={styles.passengerName}>{incomingRide.passengerName}</Text>
          <Text style={styles.routeText}>Pickup: {incomingRide.pickup}</Text>
          <Text style={styles.routeText}>Drop-off: {incomingRide.dropoff}</Text>
          <Text style={styles.fareText}>
            Est. Fare: KES {incomingRide.fare} • {incomingRide.distanceKm} km
          </Text>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.declineBtn}
              onPress={() => setIncomingRide(null)}
            >
              <Text style={styles.declineBtnText}>Decline</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.acceptBtn} onPress={handleAcceptRide}>
              <Text style={styles.primaryBtnText}>Accept Ride</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Waiting / Test Trigger */}
      {!activeRide && !incomingRide && (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>
            {isOnline ? 'Searching for nearby passengers...' : 'You are currently offline'}
          </Text>
          <Text style={styles.emptySubtitle}>
            {isOnline
              ? 'New ride requests from passengers will appear here automatically.'
              : 'Toggle the switch above to go online and start accepting rides.'}
          </Text>

          {isOnline && (
            <TouchableOpacity style={styles.simulateBtn} onPress={handleSimulateRide}>
              <Text style={styles.simulateBtnText}>+ Simulate Test Ride Request</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0f172a' },
  content: { padding: 20, paddingTop: 32 },
mapContainer: {
  height: 380, // Explicit height required for Expo Web
  width: '100%',
  borderRadius: 12,
  overflow: 'hidden',
  marginVertical: 12,
},
  mobileMapFallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapTitle: {
    color: '#38bdf8',
    fontWeight: '600',
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: { color: '#f8fafc', fontSize: 22, fontWeight: '700' },
  vehicleText: { color: '#38bdf8', fontSize: 13, marginTop: 2 },
  signOutBtn: {
    backgroundColor: '#1e293b',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  signOutText: { color: '#f87171', fontWeight: '600', fontSize: 13 },
  statusCard: {
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusLabel: { color: '#94a3b8', fontSize: 12, marginBottom: 4 },
  statusValue: { fontSize: 16, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statBox: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 16,
  },
  statNumber: { color: '#f8fafc', fontSize: 20, fontWeight: '700' },
  statLabel: { color: '#94a3b8', fontSize: 12, marginTop: 4 },
  rideCard: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#06b6d4',
  },
badgeIncoming: {
    color: '#22d3ee',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 8,
  },
  badgeActive: {
    color: '#4ade80',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 8,
  },
  passengerName: { color: '#ffffff', fontSize: 19, fontWeight: '700', marginBottom: 8 },
  routeText: { color: '#cbd5e1', fontSize: 14, marginBottom: 4 },
  fareText: { color: '#38bdf8', fontSize: 15, fontWeight: '700', marginTop: 8, marginBottom: 16 },
  actionRow: { flexDirection: 'row', gap: 12 },
  declineBtn: {
    flex: 1,
    backgroundColor: '#334155',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  declineBtnText: { color: '#f8fafc', fontWeight: '600' },
  acceptBtn: {
    flex: 2,
    backgroundColor: '#06b6d4',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryBtn: {
    backgroundColor: '#22c55e',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#0f172a', fontWeight: '700', fontSize: 15 },
  emptyCard: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  emptyTitle: { color: '#f8fafc', fontSize: 16, fontWeight: '700', marginBottom: 6 },
  emptySubtitle: { color: '#94a3b8', fontSize: 13, textAlign: 'center', lineHeight: 19 },
  simulateBtn: {
    marginTop: 18,
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#06b6d4',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  simulateBtnText: { color: '#22d3ee', fontWeight: '600', fontSize: 13 },
});