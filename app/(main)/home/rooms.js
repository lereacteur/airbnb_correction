import {
  FlatList,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "expo-router";

// Colors
import colors from "../../../assets/colors";

// Components
import { PriceView, Informations } from "../../../components";

const RoomsScreen = () => {
  const router = useRouter();

  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(
          "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/rooms"
        );

        setData(data);
        setIsLoading(false);
      } catch (error) {
        console.log("error fetchData", error);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return <ActivityIndicator size="large" color={colors.pink} />;
  }

  return (
    <FlatList
      data={data}
      renderItem={({ item, index }) => {
        return (
          <TouchableOpacity
            style={
              index === data.length - 1
                ? styles.container
                : [styles.container, styles.border]
            }
            activeOpacity={0.7}
            onPress={() => {
              router.navigate({
                pathname: "/home/room",
                params: { id: item._id },
              });
            }}
          >
            <ImageBackground
              source={{ uri: item.photos[0].url }}
              style={styles.bgImage}
            >
              <PriceView price={item.price} />
            </ImageBackground>

            <Informations
              title={item.title}
              ratingValue={item.ratingValue}
              reviews={item.reviews}
              photo={item.user.account.photo.url}
            />
          </TouchableOpacity>
        );
      }}
      keyExtractor={(item) => item._id}
      style={styles.flatList}
    />
  );
};

const styles = StyleSheet.create({
  activityIndicator: {
    paddingTop: 20,
  },
  flatList: {
    backgroundColor: colors.bgColor,
  },
  container: {
    height: 300,
    marginVertical: 10,
    marginHorizontal: 20,
  },
  border: {
    borderBottomColor: colors.lightGrey,
    borderBottomWidth: 1,
  },
  bgImage: {
    flex: 1,
    justifyContent: "flex-end",
  },
});

export default RoomsScreen;
