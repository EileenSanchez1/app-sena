import Boton from '@/components/Boton';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

const PRECIO_UNITARIO = 18000;

export default function TarjetaPadre() {
  const [cantidad, setCantidad] = useState(0);

  const aumentar = () => setCantidad(cantidad + 1);
  const disminuir = () => {
    if (cantidad > 0) setCantidad(cantidad - 1);
  };

  return (
    <ThemedView style={styles.contenedor}>
      <ThemedText type="subtitle" style={styles.titulo}>Hamburguesa sencilla</ThemedText>
      <ThemedText style={styles.valores}>Valor unitario: $ {PRECIO_UNITARIO} COP</ThemedText>
      <ThemedView style={styles.controles}>
        <Boton texto="-" onPress={disminuir} />
        <ThemedText style={styles.cantidadTexto}>{cantidad}</ThemedText>
        <Boton texto="+" onPress={aumentar} />
      </ThemedView>
      <ThemedText style={styles.valores}>Valor total: $ {cantidad * PRECIO_UNITARIO} COP</ThemedText>

      {/* Resumen del pedido */}
      <ThemedView style={styles.resumenCard}>
        <ThemedText style={{ fontWeight: '600' }}>Resumen del Pedido</ThemedText>
        <ThemedText>Cantidad total: {cantidad}</ThemedText>
        <ThemedText>Total a pagar: $ {cantidad * PRECIO_UNITARIO} COP</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    padding: 20,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  titulo: {
    marginBottom: 5,
  },
  valores: {
    fontSize: 16,
    opacity: 0.7,
    marginVertical: 10,
  },
  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    backgroundColor: 'transparent',
  },
  cantidadTexto: {
    fontSize: 18,
    marginHorizontal: 10,
  },
  resumenCard: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    width: '100%',
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#2e7d32',
  },
});