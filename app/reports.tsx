import { View } from 'react-native';
import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';

import ReportLog from '../components/reportLog';
import { getActivities, Transaction, initDB } from '../db/database';

export default function HomeScreen() {

  const [activities, setActivities] = useState<Transaction[]>([]);

  useFocusEffect(
    useCallback(() => {
      initDB();
      loadData();
    }, [])
  );

  const loadData = () => {
    const data = getActivities();
    setActivities(data);
  };

  return (
    <View style={{ flex: 1 }}>
      <ReportLog activities={activities} />
    </View>
  );
}