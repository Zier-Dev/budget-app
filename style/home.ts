import { StyleSheet } from 'react-native';

export const home = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 20,
  },
  welc: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: 'white',
    alignSelf: 'center',
  },

  // 💰 BALANCE BOX
  dash: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  moneyText: {
    fontSize: 30,
    fontWeight: 'bold',
  },

  
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  add: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    width: 320,
    alignItems: 'center',
  },

  // 📜 ACTIVITY LOG BOX (single square container)
  logBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },

  logRow: {
    padding: 15,
  },

  divider: {
    height: 1,
    backgroundColor: '#eee',
  },

  logText: {
    fontSize: 14,
    color: '#333',
  },

  trash:{
    height: 30,
    width: 70,
    backgroundColor: 'white',
    marginBottom: 10,
    alignItems: 'center',
    borderRadius: 20,
    justifyContent: 'center',
  }

});