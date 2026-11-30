import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Boton() {
  return (
    <TouchableOpacity style={styles.boton}>
      <Text>Aumentar</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botton: {
    backgroundColor: '#50adc9',
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});