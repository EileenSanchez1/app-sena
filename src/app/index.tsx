import TarjetaPadre from '@/components/TarjetaPadre';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { StyleSheet } from 'react-native';

const Inicio = () => {
  return (
    <ThemedView style={estilo.contenedor}>
      <ThemedText type="title" style={estilo.titulo}>
        App Sena
      </ThemedText>
      {/* usar mi componente */}
      <TarjetaPadre />
    </ThemedView>
  );
};

export default Inicio;

const estilo = StyleSheet.create({
  titulo: { 
    marginBottom: 20, 
    textAlign: 'center' 
  },
  contenedor: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 20 
  },
});