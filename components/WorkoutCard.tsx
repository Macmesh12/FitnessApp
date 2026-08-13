import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { useState } from "react";

type WorkoutCardProps = {
  image: string;
  title: string;
  duration: string;
  calories: string;
  onPress: () => void;
};

export default function WorkoutCard({
  image,
  title,
  duration,
  calories,
  onPress,
}: WorkoutCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Pressable
          onPress={onPress}
          style={({ pressed }) => [pressed && styles.pressed]}
        >
          <Image source={{ uri: image }} style={styles.image} />
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.favoriteButton,
            pressed && styles.favoritePressed,
          ]}
          onPress={() => setIsFavorite(!isFavorite)}
        >
          <Text style={styles.favorite}>{isFavorite ? "♥" : "♡"}</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.info, pressed && styles.pressed]}
      >
        <Text style={styles.title}>{title}</Text>

        <View style={styles.details}>
          <Text style={styles.detail}>{duration}</Text>

          <Text style={styles.detail}>{calories}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 18,
    elevation: 2,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  imageContainer: {
    position: "relative",
  },

  image: {
    width: "100%",
    height: 200,
  },
  favoriteButton: {
    position: "absolute",

    top: 12,
    right: 12,

    width: 42,
    height: 42,

    borderRadius: 21,

    backgroundColor: "#FFFFFF",

    justifyContent: "center",
    alignItems: "center",

    elevation: 3,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },
  favoritePressed: {
    opacity: 0.6,
  },
  favorite: {
    fontSize: 24,
    color: "#FF5A70",
  },
  info: {
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 10,
  },
  details: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detail: {
    fontSize: 14,
    color: "#888888",
  },
  pressed: {
    opacity: 0.7,
  },
});
