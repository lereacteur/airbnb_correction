import { useState, useEffect } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { Platform } from "react-native";
import MapView, {
  PROVIDER_GOOGLE,
  PROVIDER_DEFAULT,
  Marker,
} from "react-native-maps";
import { useLocalSearchParams, useGlobalSearchParams } from "expo-router";
import axios from "axios";

import colors from "../../../assets/colors";
import { Informations, PriceView } from "../../../components";

const RoomScreen = () => {
  const [displayAllText, setDisplayAllText] = useState(false);
  const [data, setData] = useState(null);
  const [isLoading, setIsloading] = useState(true);

  const { id } = useLocalSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(
          `https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/rooms/${id}`
        );
        setData(data);

        setIsloading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  return isLoading ? (
    <ActivityIndicator
      color={colors.pink}
      size="large"
      style={styles.activityIndicator}
    />
  ) : (
    <ScrollView style={styles.scrollView}>
      <View style={styles.relative}>
        <View>
          <View style={styles.slide} key={data.photos[0].picture_id}>
            <Image source={{ uri: data.photos[0].url }} style={styles.img} />
          </View>
        </View>

        <View style={styles.absolute}>
          <PriceView price={data.price} />
        </View>
      </View>

      <View style={styles.margin}>
        <Informations
          title={data.title}
          photo={data.user.account.photo.url}
          reviews={data.reviews}
        />
      </View>

      <TouchableOpacity
        style={styles.description}
        onPress={() => {
          setDisplayAllText(!displayAllText);
        }}
      >
        <Text
          numberOfLines={displayAllText === false ? 3 : null}
          style={styles.description}
        >
          {data.description}
        </Text>
      </TouchableOpacity>
      <MapView
        style={styles.map}
        provider={
          Platform.OS === "android" ? PROVIDER_GOOGLE : PROVIDER_DEFAULT
        }
        initialRegion={{
          latitude: data.location[1],
          longitude: data.location[0],
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
      >
        <Marker
          coordinate={{
            latitude: data.location[1],
            longitude: data.location[0],
          }}
          title={data.title}
        />
      </MapView>
    </ScrollView>
  );
};

export default RoomScreen;

const styles = StyleSheet.create({
  activityIndicator: {
    paddingTop: 20,
  },
  scrollView: {
    backgroundColor: colors.bgColor,
  },
  img: { height: "100%", width: "100%" },
  relative: {
    position: "relative",
  },
  absolute: {
    position: "absolute",
    bottom: 0,
  },
  description: {
    marginHorizontal: 10,
    lineHeight: 20,
    marginBottom: 10,
  },
  margin: {
    marginHorizontal: 20,
  },
  map: {
    height: 300,
    width: "100%",
  },
  wrapper: {
    height: 240,
  },
  slide: {
    height: 240,
  },
});
