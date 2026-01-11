import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

// 1. استيراد جميع الشاشات
import ClassSetupScreen from './src/screens/ClassSetupScreen';
import GenderScreen from './src/screens/GenderScreen';
import GradingScreen from './src/screens/GradingScreen';
import HistoriqueScreen from './src/screens/HistoriqueScreen';
import MeasurementScreen from './src/screens/MeasurementScreen';
import SetupScreen from './src/screens/SetupScreen';
import StudentListScreen from './src/screens/StudentListScreen';
import SummaryDiagnostic from './src/screens/SummaryDiagnostic';
import SummaryScreen from './src/screens/SummaryScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />

      <Stack.Navigator
        initialRouteName="Setup"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right'
        }}
      >

        {/* المرحلة 1: الإعداد */}
        <Stack.Screen name="Setup" component={SetupScreen} />

        {/* المرحلة 2: تحديد الجنس (الجديدة) */}
        <Stack.Screen name="Gender" component={GenderScreen} />

        {/* المرحلة 3: القياس (المضمار/القفز) */}
        <Stack.Screen name="Measurement" component={MeasurementScreen} />

        {/* المرحلة 4: التنقيط اليدوي */}
        <Stack.Screen name="Grading" component={GradingScreen} />

        {/* المرحلة 5: التقرير النهائي (Sommative) */}
        <Stack.Screen name="Summary" component={SummaryScreen} />

        {/* المرحلة 5b: التقرير التشخيصي (Diagnostic) */}
        <Stack.Screen name="SummaryDiagnostic" component={SummaryDiagnostic} />

        {/* Historique (Séances + Fichiers exports) */}
        <Stack.Screen name="Historique" component={HistoriqueScreen} />

        {/* --- NOUVEAUX ÉCRANS SAFE --- */}
        <Stack.Screen name="StudentListScreen" component={StudentListScreen} options={{ title: 'Validation' }} />
        <Stack.Screen name="ClassSetup" component={ClassSetupScreen} options={{ title: 'Nouvelle Classe' }} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}