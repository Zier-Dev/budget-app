import { View, Text, ScrollView } from 'react-native';
import { Transaction } from '../db/database';
import { report } from '../style/report';

type Props = {
  activities: Transaction[];
};

export default function ReportLog({ activities }: Props) {
  const now = new Date();

  // =========================
  // 📅 DATE FILTERS
  // =========================

  const isToday = (date: string) => {
    const d = new Date(date);

    return (
      d.getDate() === now.getDate() &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear()
    );
  };

  const isThisWeek = (date: string) => {
    const d = new Date(date);

    const firstDay = new Date(now);
    firstDay.setDate(now.getDate() - now.getDay());

    return d >= firstDay && d <= now;
  };

  const isThisMonth = (date: string) => {
    const d = new Date(date);

    return (
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear()
    );
  };

  const isThisYear = (date: string) => {
    const d = new Date(date);

    return d.getFullYear() === now.getFullYear();
  };

  // =========================
  // 💰 TOTAL CALCULATION
  // =========================

  const calculateTotals = (filtered: Transaction[]) => {
    let income = 0;
    let expense = 0;

    filtered.forEach((item) => {
      if (item.type === 'income') {
        income += item.amount;
      } else {
        expense += item.amount;
      }
    });

    return {
      income,
      expense,
      saved: income - expense,
    };
  };

  // =========================
  // 📊 FILTERED DATA
  // =========================

  const daily = calculateTotals(
    activities.filter((item) => isToday(item.date))
  );

  const weekly = calculateTotals(
    activities.filter((item) => isThisWeek(item.date))
  );

  const monthly = calculateTotals(
    activities.filter((item) => isThisMonth(item.date))
  );

  const yearly = calculateTotals(
    activities.filter((item) => isThisYear(item.date))
  );

  // =========================
  // 💡 SAFE FORMAT FUNCTION
  // =========================

  const formatMoney = (value: number) =>
    `₱${Number(value || 0).toLocaleString('en-PH')}`;

  // =========================
  // 🖥️ UI
  // =========================

  return (
    <ScrollView style={report.container}>

      {/* DAILY */}
      <View style={report.card}>
        <Text style={report.title}>Daily Report</Text>

        <Text style={report.text}>
          Income: {formatMoney(daily.income)}
        </Text>

        <Text style={report.text}>
          Expense: {formatMoney(daily.expense)}
        </Text>

        <Text style={report.saved}>
          Saved: {formatMoney(daily.saved)}
        </Text>
      </View>

      {/* WEEKLY */}
      <View style={report.card}>
        <Text style={report.title}>Weekly Report</Text>

        <Text style={report.text}>
          Income: {formatMoney(weekly.income)}
        </Text>

        <Text style={report.text}>
          Expense: {formatMoney(weekly.expense)}
        </Text>

        <Text style={report.saved}>
          Saved: {formatMoney(weekly.saved)}
        </Text>
      </View>

      {/* MONTHLY */}
      <View style={report.card}>
        <Text style={report.title}>Monthly Report</Text>

        <Text style={report.text}>
          Income: {formatMoney(monthly.income)}
        </Text>

        <Text style={report.text}>
          Expense: {formatMoney(monthly.expense)}
        </Text>

        <Text style={report.saved}>
          Saved: {formatMoney(monthly.saved)}
        </Text>
      </View>

      {/* YEARLY */}
      <View style={report.card}>
        <Text style={report.title}>Yearly Report</Text>

        <Text style={report.text}>
          Income: {formatMoney(yearly.income)}
        </Text>

        <Text style={report.text}>
          Expense: {formatMoney(yearly.expense)}
        </Text>

        <Text style={report.saved}>
          Saved: {formatMoney(yearly.saved)}
        </Text>
      </View>

    </ScrollView>
  );
}