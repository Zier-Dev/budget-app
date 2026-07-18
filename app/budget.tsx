import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';

import { setBudget, getBudget, getActivities } from '../db/database';
import { report } from '../style/report';

export default function BudgetScreen() {

  const [budgetInput, setBudgetInput] = useState('');
  const [currentBudget, setCurrentBudget] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);

  // =========================
  // 🚀 INITIAL LOAD
  // =========================
  useEffect(() => {
    
    loadBudget();
    loadSpent();
  }, []);

  // =========================
  // 💰 LOAD BUDGET
  // =========================
  const loadBudget = () => {
    const data = getBudget();
    setCurrentBudget(data);
  };

  // =========================
  // 📊 LOAD EXPENSES
  // =========================
  const loadSpent = () => {
    const activities = getActivities();

    const total = activities.reduce((sum, item) => {
      return item.type === 'expense' ? sum + item.amount : sum;
    }, 0);

    setTotalSpent(total);
  };

  // =========================
  // 💾 SAVE BUDGET
  // =========================
  const saveBudgetHandler = () => {
    const value = parseFloat(budgetInput);

    if (!isNaN(value)) {
      setBudget(value);
      setBudgetInput('');
      loadBudget();
    }
  };

  // =========================
  // 🖥️ UI
  // =========================
  return (
    <View style={report.container}>

      <Text style={report.report}>Budget Goal</Text>

      <View style={report.card}>

        <Text style={report.title}>
          Goal: ₱{Number(currentBudget || 0).toLocaleString('en-PH')}
        </Text>

        <TextInput
          placeholder="Enter budget amount"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={budgetInput}
          onChangeText={setBudgetInput}
          style={{
            backgroundColor: '#fff',
            padding: 12,
            borderRadius: 10,
            marginTop: 20,
          }}
        />

        <TouchableOpacity
          onPress={saveBudgetHandler}
          style={{
            backgroundColor: '#4CAF50',
            padding: 15,
            borderRadius: 10,
            marginTop: 15,
            alignItems: 'center',
          }}
        >
          <Text style={{ fontWeight: 'bold' }}>
            Save Goal
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}