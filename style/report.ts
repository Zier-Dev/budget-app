import { StyleSheet } from 'react-native';

export const report = StyleSheet.create({

  // MAIN CONTAINER
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 20,
  },

  // PAGE TITLE
  report: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'white',
    alignSelf: 'center',
  },

  // REPORT CARD
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  // CARD TITLE
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 15,
  },

  // NORMAL TEXT
  text: {
    fontSize: 18,
    color: '#000000',
    marginBottom: 8,
  },

  // SAVED TEXT
  saved: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#087e4f',
    marginTop: 10,
  },

});