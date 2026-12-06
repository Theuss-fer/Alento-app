import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTradition} from '../context/TraditionContext';
import {colors} from '../theme';
import HomeScreen from '../screens/HomeScreen';
import ConfigScreen from '../screens/ConfigScreen';
import LivrosScreen from '../screens/LivrosScreen';
import TradicaoScreen from '../screens/TradicaoScreen';
import CapitulosScreen from '../screens/CapitulosScreen';
import LeituraScreen from '../screens/LeituraScreen';
import DevocionalScreen from '../screens/DevocionalScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const {carregando, tradicao} = useTradition();

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{
      headerShown: false,
      contentStyle: {backgroundColor: colors.background}
    }}>
      {!tradicao ? (
        <Stack.Screen name="Tradicao" component={TradicaoScreen} />
      ) : (
        <>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Config" component={ConfigScreen} />
          <Stack.Screen name="Livros" component={LivrosScreen} />
          <Stack.Screen name="Capitulos" component={CapitulosScreen} />
          <Stack.Screen name="Leitura" component={LeituraScreen} />
          <Stack.Screen name="Devocional" component={DevocionalScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
