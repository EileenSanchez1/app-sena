import { StyleSheet, Text, TouchableOpacity } from "react-native";

type BotonProps = {
  texto: string;
  onPress: () => void;
};

export default function Boton({ texto, onPress }: BotonProps) {
  return (
    <TouchableOpacity style={styles.boton} onPress={onPress}>
      <Text>{texto}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: '#50adc9',
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});