import { View, Text, ScrollView } from 'react-native';
import { Transaction } from '../db/database';
import { activityLog } from '../style/activityLog';

type Props = {
  activities: Transaction[];
};

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' });
};

const formatTime = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit', hour12: true });
};

export default function ActivityLog({ activities }: Props) {
  const limited = activities.slice(0, 100);
  return (
    <View style={activityLog.container}>
      <Text style={activityLog.heading}>Activity Log</Text>

      {activities.length === 0 ? (
        <Text style={activityLog.empty}>No transactions yet.</Text>
      ) : (
        <ScrollView>
          
          {limited.map((item) => ( 
            <View key={item.id} style={activityLog.row}>

              {/* Icon */}
              <View style={[activityLog.iconBox, item.type === 'income' ? activityLog.iconBoxIncome : activityLog.iconBoxExpense]}>
                <Text style={activityLog.iconText}>
                  {item.type === 'income' ? '↑' : '↓'}
                </Text>
              </View>

              {/* Note + Date/Time */}
              <View style={activityLog.info}>
                <Text style={activityLog.note}>{item.note}</Text>
                <Text style={activityLog.dateTime}>
                  {formatDate(item.date)} · {formatTime(item.date)}
                </Text>
              </View>

              {/* Amount */}
              <Text style={[activityLog.amount, item.type === 'income' ? activityLog.amountIncome : activityLog.amountExpense]}>
                {item.type === 'income' ? '+' : '-'}₱{Number(item.amount).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
              </Text>

            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}