import Cajataller from './src/screens/Cajataller';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ height: '50%' }}>
        {/* {<vista/> } */}
        <Cajataller />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

