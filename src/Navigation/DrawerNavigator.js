import { createDrawerNavigator } from '@react-navigation/drawer';

import HomeScreen from '../Screens/Home';
import Perfil from '../Screens/Perfil';
import Configuracoes from '../Screens/Configuracoes';

const Drawer = createDrawerNavigator();

export function DrawerNavigator() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: true }}>
      <Drawer.Screen name="Inicio" component={HomeScreen} />
      <Drawer.Screen name="Perfil" component={Perfil} />
      <Drawer.Screen name="Configurações" component={Configuracoes} />
    </Drawer.Navigator>
  );
}