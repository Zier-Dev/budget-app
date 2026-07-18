import { StyleSheet } from 'react-native';

export const activityLog = StyleSheet.create({
  container: {
    marginTop: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  heading: {
    fontSize: 14,
    fontWeight: '700',
    color: '#555',
    letterSpacing: 1,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  empty: {
    textAlign: 'center',
    color: '#aaa',
    fontSize: 14,
    paddingVertical: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconBoxIncome: {
    backgroundColor: '#e8f5e9',
  },
  iconBoxExpense: {
    backgroundColor: '#fdecea',
  },
  iconText: {
    fontSize: 16,
  },
  info: {
    flex: 1,
  },
  note: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  dateTime: {
    fontSize: 11,
    color: '#aaa',
    marginTop: 2,
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
  },
  amountIncome: {
    color: '#2e7d32',
  },
  amountExpense: {
    color: '#c62828',
  },
});