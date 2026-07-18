import { Drawer } from 'expo-router/drawer';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';

import { BackHandler, TouchableOpacity, Text, View } from 'react-native';

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: '#ffffff',
        },
      }}
      drawerContent={(props) => (
        <View style={{ flex: 1 }}>
          
          <DrawerContentScrollView {...props}>
            <DrawerItemList {...props} />
          </DrawerContentScrollView>

          <TouchableOpacity
            onPress={() => BackHandler.exitApp()}
            style={{
              padding: 20,
              marginTop: 'auto',
            }}
          >
            <Text style={{ color: 'red', fontSize: 18, fontWeight: 'bold' }}>
              Exit
            </Text>
          </TouchableOpacity>

        </View>
      )}
    >
      <Drawer.Screen name="index" options={{ title: 'Home' }} />
      <Drawer.Screen name="reports" options={{ title: 'Report' }} />
     <Drawer.Screen name="budget" options={{ title: 'Budget Goals' }} />
    <Drawer.Screen name="debts" options={{ title: 'Debts' }} />
     <Drawer.Screen name="about" options={{ title: 'About' }} />
    </Drawer>
  );
}