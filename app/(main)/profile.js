import { useState, useEffect, useContext } from "react";
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { AuthContext } from "../../context/AuthContext";
import * as ImagePicker from "expo-image-picker";

import axios from "axios";

// Colors & Icons
import colors from "../../assets/colors";
import { FontAwesome5, MaterialIcons } from "@expo/vector-icons";

// Components
import Button from "../../components/Button";
import Input from "../../components/Input";
import LargeInput from "../../components/LargeInput";
import Message from "../../components/Message";

const ProfileScreen = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [displayMessage, setDisplayMessage] = useState(null);
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [picture, setPicture] = useState(null);
  const [isPictureModified, setIsPictureModified] = useState(false);
  const [isInfosModified, setIsInfosModified] = useState(false);

  const { userToken, userId, logout } = useContext(AuthContext);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data } = await axios.get(
        `https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/${userId}`,
        {
          headers: {
            Authorization: "Bearer " + userToken,
          },
        }
      );

      setUserName(data.username);
      setEmail(data.email);
      setDescription(data.description);

      if (data.photo) {
        setPicture(data.photo.url);
      }

      setIsLoading(false);
    } catch (error) {
      setDisplayMessage({
        message: "An error occurred",
        color: "error",
      });
    }
  };

  // update informations
  const editInformations = async () => {
    setDisplayMessage(false);

    if (isPictureModified || isInfosModified) {
      setIsLoading(true);

      // send request to update picture
      if (isPictureModified) {
        try {
          const uri = picture;
          const uriParts = uri.split(".");
          const fileType = uriParts.at(-1);

          const formData = new FormData();
          formData.append("photo", {
            uri,
            name: `userPicture.${fileType}`,
            type: `image/${fileType}`,
          });

          const { data } = await axios.put(
            `https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/upload_picture`,
            formData,
            {
              headers: {
                Authorization: "Bearer " + userToken,
                "Content-Type": "multipart/form-data",
              },
            }
          );

          if (data) {
            setPicture(data.photo?.url);

            setDisplayMessage({
              message: "Your profile has been updated",
              color: "success",
            });
          }
        } catch (error) {
          setDisplayMessage({
            message: error.response.data.error,
            color: "error",
          });
        }
      }

      // send request to update informations (except picture)
      if (isInfosModified) {
        try {
          const body = {
            email: email,
            username: userName,
            description: description,
          };

          const { data } = await axios.put(
            `https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/update`,
            body,
            {
              headers: {
                Authorization: "Bearer " + userToken,
              },
            }
          );

          if (data) {
            setUserName(data.username);
            setEmail(data.email);
            setDescription(data.description);

            setDisplayMessage({
              message: "Your profile has been updated",
              color: "success",
            });
          } else {
            setDisplayMessage({
              message: "An error occurred",
              color: "error",
            });
          }
        } catch (error) {
          setDisplayMessage({
            message: error.response.data.error,
            color: "error",
          });
        }
      }

      isPictureModified && setIsPictureModified(false);
      isInfosModified && setIsInfosModified(false);

      setIsLoading(false);
    } else {
      setDisplayMessage({
        message: "Change at least one information",
        color: "error",
      });
    }
  };

  // get picture from image library
  const uploadPicture = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status === "granted") {
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [1, 1],
      });

      if (!result.canceled) {
        setPicture(result.assets[0].uri);

        if (!isPictureModified) {
          setIsPictureModified(true);
        }
      }
    }
    setDisplayMessage(false);
  };

  // get picture from camera
  const takePicture = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status === "granted") {
      const result = await ImagePicker.launchCameraAsync();

      if (!result.canceled) {
        setPicture(result.assets[0].uri);

        if (!isPictureModified) {
          setIsPictureModified(true);
        }
      }
    }
    setDisplayMessage(false);
  };

  return (
    <KeyboardAwareScrollView style={styles.safeAreaView}>
      {isLoading ? (
        <ActivityIndicator
          color={colors.pink}
          size="large"
          style={styles.activityIndicator}
        />
      ) : (
        <View style={styles.mainView}>
          <View style={styles.topView}>
            <TouchableOpacity style={styles.pictureView}>
              {picture ? (
                <Image
                  source={{ uri: picture }}
                  style={styles.picture}
                  resizeMode="cover"
                />
              ) : (
                <FontAwesome5
                  name="user-alt"
                  size={100}
                  color={colors.lightGrey}
                />
              )}
            </TouchableOpacity>
            <View style={styles.icons}>
              <TouchableOpacity
                onPress={() => {
                  uploadPicture();
                }}
              >
                <MaterialIcons
                  name="photo-library"
                  size={30}
                  color={colors.grey}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => {
                  takePicture();
                }}
              >
                <FontAwesome5 name="camera" size={30} color={colors.grey} />
              </TouchableOpacity>
            </View>
          </View>

          <Input
            state={email}
            setState={setEmail}
            setDisplayMessage={setDisplayMessage}
          />
          <Input
            value={userName}
            state={userName}
            setState={setUserName}
            setDisplayMessage={setDisplayMessage}
            setIsInfosModified={isInfosModified}
          />
          <LargeInput
            state={description}
            setState={setDescription}
            setDisplayMessage={setDisplayMessage}
            setIsInfosModified={setIsInfosModified}
          />

          <View style={styles.view}>
            {displayMessage && (
              <Message
                message={displayMessage.message}
                color={displayMessage.color}
              />
            )}
          </View>

          <Button text="Update" func={editInformations} />
          <Button
            text="Log out"
            func={() => {
              logout();
            }}
            backgroundColor={true}
          />
        </View>
      )}
    </KeyboardAwareScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    backgroundColor: colors.bgColor,
  },
  mainView: {
    alignItems: "center",
    backgroundColor: colors.bgColor,
  },
  picture: {
    height: 150,
    width: 150,
    borderRadius: 150,
  },
  pictureView: {
    marginVertical: 20,
    width: 170,
    height: 170,
    borderRadius: 170,
    alignItems: "center",
    justifyContent: "center",
    borderColor: colors.lightPink,
    borderWidth: 2,
  },
  topView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  icons: {
    marginLeft: 20,
  },
  iconButton: {
    marginTop: 40,
  },
  view: {
    height: 30,
  },
});
