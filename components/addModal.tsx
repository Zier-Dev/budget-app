import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useState } from 'react';
import { addActivity } from '../db/database';
import { addModalST } from '../style/addModalST';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSave: () => void;
};

export default function AddModal({ visible, onClose, onSave }: Props) {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('income');

  const handleSave = () => {
    const parsed = parseFloat(amount);
    if (!parsed || parsed <= 0) return;

    addActivity({
      type,
      amount: parsed,
      note: note.trim() || (type === 'income' ? 'Income' : 'Expense'),
      date: new Date().toISOString(),
    });

    // Reset fields
    setAmount('');
    setNote('');
    setType('income');

    onSave();
    onClose();
  };

  const handleClose = () => {
    setAmount('');
    setNote('');
    setType('income');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={addModalST.overlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={addModalST.sheet}
          >
            {/* Header */}
            <View style={addModalST.header}>
              <Text style={addModalST.title}>Add Transaction</Text>
              <TouchableOpacity onPress={handleClose} style={addModalST.closeBtn}>
                <Text style={addModalST.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Type Toggle */}
            <View style={addModalST.toggleRow}>
              <TouchableOpacity
                style={[addModalST.toggleBtn, type === 'income' && addModalST.toggleActive]}
                onPress={() => setType('income')}
              >
                <Text style={[addModalST.toggleLabel, type === 'income' && addModalST.toggleLabelActive]}>
                  + Income
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[addModalST.toggleBtn, type === 'expense' && addModalST.toggleActiveExpense]}
                onPress={() => setType('expense')}
              >
                <Text style={[addModalST.toggleLabel, type === 'expense' && addModalST.toggleLabelActive]}>
                  − Expense
                </Text>
              </TouchableOpacity>
            </View>

            {/* Amount Input */}
            <View style={addModalST.amountRow}>
              <Text style={addModalST.peso}>₱</Text>
              <TextInput
                style={addModalST.amountInput}
                value={amount}
                onChangeText={(v) => setAmount(v.replace(/[^0-9.]/g, ''))}
                keyboardType="decimal-pad"
                placeholder="0.00"
                placeholderTextColor="#aaa"
                autoFocus
              />
            </View>

            {/* Note Input */}
            <TextInput
              style={addModalST.noteInput}
              value={note}
              onChangeText={setNote}
              placeholder="Reason (e.g. Allowance, Groceries...)"
              placeholderTextColor="#aaa"
              maxLength={60}
            />

            {/* Save Button */}
            <TouchableOpacity
              style={[addModalST.saveBtn, type === 'expense' && addModalST.saveBtnExpense]}
              onPress={handleSave}
            >
              <Text style={addModalST.saveText}>Save</Text>
            </TouchableOpacity>
          </KeyboardAvoidingView>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

