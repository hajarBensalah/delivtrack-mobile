import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";

export default function DApp() {
  return (
    <View style={{flex:1}}>
      <View style={{ flex:1,backgroundColor: 'powderblue' }} > </View>
      <View style={{ flex:2, backgroundColor: 'skyblue' }} />
      <View style={{ flex:3,backgroundColor: 'steelblue' }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  textstyle: {
    fontSize: 22,
    color: 'red'
  },
  Imagestyle: {
    width: 200,
    height: 100
  }
});