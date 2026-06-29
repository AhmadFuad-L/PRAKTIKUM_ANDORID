import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  id: number;
  sumberGambar: string;
  judul: string;
  keterangan: string;
};

const PlaceholderImage = require("@/assets/images/08.jpeg");

export default function Card({
  id,
  sumberGambar,
  judul,
  keterangan,
}: Props) {
  const imageSource = sumberGambar
    ? { uri: sumberGambar }
    : PlaceholderImage;

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/details/[id]",
          params: {
            id: id.toString(),
          },
        })
      }
    >
      <View style={styles.panel}>
        <Image
          style={styles.image}
          source={imageSource}
        />

        <View>
          <Text style={styles.textWhite}>{judul}</Text>
          <Text style={styles.textWhiteKecil}>{keterangan}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: "#25292e",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
  },

  image: {
    width: 100,
    height: 70,
    marginRight: 20,
  },

  textWhite: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  textWhiteKecil: {
    color: "#ccc",
    fontSize: 14,
  },
});