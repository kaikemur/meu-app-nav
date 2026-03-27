import { View,Text,Button } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Tela de perfil</Text>

      <Button title="Voltar para tela inicial" 
      onPress={() => navigation.navigate("home")} 
      />
    </View>
  );
}