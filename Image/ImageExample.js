import React from "react";
import { ScrollView, View, Image } from "react-native";

const ImageExample = () => {
  return (
    <ScrollView>
      <View style={{ alignItems: "center", backgroundColor: "olive" }}>
        <Image
          style={{ width: 400, height: 700, marginTop: 10 }}
          source={{
            uri: "https://images.unsplash.com/photo-1756786605225-6f5f30007911?q=80&w=1009&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          }}
          resizeMode="center"
        />
        <Image
          style={{ width: 400, height: 700, marginTop: 10 }}
          source={{
            uri: "https://images.unsplash.com/photo-1756786605225-6f5f30007911?q=80&w=1009&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          }}
          resizeMode="center"
        />
        <Image
          style={{ width: 400, height: 700, marginTop: 10 }}
          source={{
            uri: "https://images.unsplash.com/photo-1756786605225-6f5f30007911?q=80&w=1009&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          }}
          resizeMode="center"
        />
      </View>
    </ScrollView>
  );
};

export default ImageExample;


