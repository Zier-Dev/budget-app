import { View, Text, TouchableOpacity } from 'react-native';
import { home } from '../style/home';
import { useEffect, useState } from 'react';

import { initDB, getActivities, Transaction, clearActivities } from '../db/database';
import AddModal from '../components/addModal';
import ActivityLog from '../components/activityLog';
import DeleteModal from '../components/deleteModal';


export default function HomeScreen() {

  // 🧠 STATE
  const [balance, setBalance] = useState(0);
  const [activities, setActivities] = useState<Transaction[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // 🚀 INIT DB
  useEffect(() => {
    initDB();
    loadData();
  }, []);

  // 📥 LOAD DATA
  const loadData = () => {
    const data = getActivities() || [];

    setActivities(data);

    let total = 0;

    data.forEach((item) => {
      total += item.type === 'income'
        ? Number(item.amount)
        : -Number(item.amount);
    });

    setBalance(total);
  };

  

  

  return (
    <View style={home.container}>
      


        <Text style={home.welc}>Welcome Back </Text>
        <TouchableOpacity
            style={[home.trash, { alignSelf: 'flex-end' }]}
            onPress={() => setDeleteModalVisible(true)}
          >
            <Text>Delete All</Text>
          </TouchableOpacity>

        <View style={home.dash}>
          <Text>Balance:</Text>
          <Text style={home.moneyText}>₱ {balance}</Text>
        </View>

        <View style={home.buttonRow}>
          <TouchableOpacity style={home.add} onPress={() => setModalVisible(true)}>
            <Text>Update Balance</Text>
          </TouchableOpacity>
        </View>

        {/* Activity Log */}
        <ActivityLog activities={activities} />

        {/* Add/Reduce Modal */}
        <AddModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onSave={loadData}
        />

        <DeleteModal
          visible={deleteModalVisible}
            onCancel={() => setDeleteModalVisible(false)}
            onConfirm={() => {
              clearActivities();
              loadData();
              setDeleteModalVisible(false);
                }}
/>

      </View>
   
  );
}