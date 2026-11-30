import TarjetaPadre from '@/components/TarjetaPadre';
import { StyleSheet, Text, View } from 'react-native';

const Inicio = () => {
  return (
    <View style={estilo.contenedor}>
      <Text style={estilo.titulo}>
        App Sena
      </Text>
      {/* usar mi componente */}
      <TarjetaPadre />
    </View>
  );
};

export default Inicio;

const estilo = StyleSheet.create({
  titulo: {
    color: '#ff0000',
    fontSize: 30,
  },
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});