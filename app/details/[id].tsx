import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const dataCard = require("../../assets/images/dataCard.json");

type Post = {
  id: number;
  sumberGambar: string;
  judul: string;
  keterangan: string;
};

export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const detail: Post | undefined = dataCard.post.find(
    (item: Post) => item.id === Number(id)
  );

  if (!detail) {
    return (
      <View style={styles.center}>
        <Text>Data tidak ditemukan.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={detail.sumberGambar}
        contentFit="cover"
      />

      <View style={styles.bottom}>
        <Text style={styles.judul}>{detail.judul}</Text>

        <Text style={styles.keterangan}>
          {detail.keterangan}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  image: {
    width: "100%",
    height: 320,
  },

  bottom: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    marginTop: -20,
    padding: 24,
  },

  judul: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },

  keterangan: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});