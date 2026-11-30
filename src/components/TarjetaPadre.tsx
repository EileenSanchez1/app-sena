import Boton from '@/components/Boton';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function TarjetaPadre() {
  const [cantidad, setCantidad] = useState(0);

  const aumentar = () => setCantidad(cantidad + 1);
  const disminuir = () => setCantidad(cantidad - 1);

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Nombre producto</Text>
      <Text style={styles.valores}>Valor unitario</Text>
      <Boton texto="Aumentar" onPress={() => {}} />
      <Text style={styles.valores}>Valor total</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#a0c0dc',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valores: {
    color: '#7ce0ff',
    fontSize: 20,
  },
  titulo: {
    color: '#50adc9',
    fontSize: 20,
  },
});