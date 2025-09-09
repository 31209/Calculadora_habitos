import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";

export default function App() {
  const [habito, setHabito] = useState("");
  const [habitos, setHabitos] = useState([]);

  // Frases motivadoras
  const frases = [
    "🌟 ¡Eres increíble, sigue así!",
    "🔥 La constancia te hace imparable.",
    "💪 ¡Cada día eres más fuerte!",
    "🚀 Hoy sembraste hábitos, mañana cosecharás éxitos.",
    "🌈 ¡Tu esfuerzo vale oro!",
  ];

  const agregarHabito = () => {
    if (habito.trim() !== "") {
      setHabitos([...habitos, { nombre: habito, cumplido: false }]);
      setHabito("");
    }
  };

  const marcarCumplido = (index) => {
    const nuevos = [...habitos];
    nuevos[index].cumplido = !nuevos[index].cumplido;
    setHabitos(nuevos);
  };

  const cumplidos = habitos.filter((h) => h.cumplido).length;
  const total = habitos.length;
  const puntos = total > 0 ? Math.round((cumplidos / total) * 100) : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌟 Calculadora de Hábitos 📝</Text>

      {/* Input para hábitos */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe un hábito..."
          value={habito}
          onChangeText={setHabito}
        />
        <TouchableOpacity style={styles.addBtn} onPress={agregarHabito}>
          <Text style={styles.addText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de hábitos */}
      <FlatList
        data={habitos}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item, index }) => (
          <View style={[styles.item, item.cumplido && styles.cumplido]}>
            <Text style={styles.itemText}>{item.nombre}</Text>
            <TouchableOpacity
              style={item.cumplido ? styles.doneBtn : styles.markBtn}
              onPress={() => marcarCumplido(index)}
            >
              <Text style={styles.btnText}>
                {item.cumplido ? "🎉 Hecho" : "Marcar"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Resumen */}
      {total > 0 && (
        <View style={styles.resumenBox}>
          <Text style={styles.resumen}>
            ✅ Has cumplido {cumplidos} de {total} hábitos
          </Text>
          <Text style={styles.puntos}>Puntuación: {puntos}/100</Text>
          {cumplidos > 0 && (
            <Text style={styles.motivacion}>
              {frases[Math.floor(Math.random() * frases.length)]}
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fdf6e3", // beige pastel
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#5b4636",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
    width: "100%",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d6b89c",
    backgroundColor: "#fffaf0",
    padding: 10,
    borderRadius: 10,
    flex: 1,
  },
  addBtn: {
    backgroundColor: "#c89b6d",
    marginLeft: 10,
    padding: 12,
    borderRadius: 10,
    justifyContent: "center",
  },
  addText: {
    color: "white",
    fontWeight: "bold",
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fffaf0",
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e5dcc5",
    width: "100%",
  },
  cumplido: {
    backgroundColor: "#e3f9e5",
    borderColor: "#b5e0b8",
  },
  itemText: {
    fontSize: 16,
    fontWeight: "600",
  },
  markBtn: {
    backgroundColor: "#8ab6d6",
    padding: 8,
    borderRadius: 8,
  },
  doneBtn: {
    backgroundColor: "#aaa",
    padding: 8,
    borderRadius: 8,
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
  resumenBox: {
    marginTop: 20,
    alignItems: "center",
    backgroundColor: "#fff3cd",
    padding: 15,
    borderRadius: 12,
    width: "100%",
  },
  resumen: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#5b4636", 
  },
  puntos: {
    marginTop: 5,
    fontSize: 15,
    fontWeight: "600",
    color: "#9a6f50",
  },
  motivacion: {
    marginTop: 10,
    fontSize: 15,
    fontStyle: "italic",
    color: "#4b5563",
    textAlign: "center",
  },
});
