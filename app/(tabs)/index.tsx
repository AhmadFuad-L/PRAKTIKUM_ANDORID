import Card from "@/components/Card";
import { FlatList, StyleSheet, View } from "react-native";
const dataCard = require("@/assets/images/dataCard.json");

export default function Index() {
  return (
    <View style={styles.container}>
      <FlatList
        data={dataCard.post}
        renderItem={({ item, index }) => (
          <Card
            id={item.id}
            sumberGambar={item.sumberGambar}
            judul={item.judul}
            keterangan={item.keterangan}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
});

