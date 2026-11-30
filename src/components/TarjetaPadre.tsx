import Boton from '@/components/Boton';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const PRECIO_UNITARIO = 18000;

export default function TarjetaPadre() {
  const [cantidad, setCantidad] = useState(0);

  const aumentar = () => setCantidad(cantidad + 1);
  const disminuir = () => {
  if (cantidad > 0) setCantidad(cantidad - 1);
};

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Hamburguesa sencilla</Text>
      <Text style={styles.valores}>Valor unitario: $ {PRECIO_UNITARIO} COP</Text>
      <View style={styles.controles}>
        <Boton texto="-" onPress={disminuir} />
        <Text style={styles.cantidadTexto}>{cantidad}</Text>
        <Boton texto="+" onPress={aumentar} />
      </View>
      <Text style={styles.valores}>Valor total: $ {cantidad * PRECIO_UNITARIO} COP</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 10, 
    width: '100%', 
    alignItems: 'center', 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    elevation: 3 
  },
  titulo: { 
    fontSize: 18, 
    fontWeight: '600', 
    marginBottom: 5 
  },
  valores: { 
    fontSize: 16, 
    color: '#666', 
    marginBottom: 15 
  },
  controles: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 15, 
    marginBottom: 15 
  },
  cantidadTexto: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginHorizontal: 10 },
});