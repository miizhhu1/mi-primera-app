import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet, View } from 'react-native';
import EmployeeList from './src/components/EmployeeList';
import CompanyHeader from './src/components/CompanyHeader';

import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (

    <SafeAreaProvider >
      <StatusBar style='light'
      />
      <SafeAreaView style={styles.safeArea}>
        <View>
          <CompanyHeader />
        </View>
        <View style={styles.appContainer}>
          <EmployeeList />
        </View>

      </SafeAreaView>
    </SafeAreaProvider>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#2196F3'
  },

  appContainer: {
    flex: 1,
    backgroundColor: '#ffffff'
  }
});
