
import React, { useState } from "react";
import {
  SafeAreaView, ScrollView, View, Text, TextInput,
  Pressable, StyleSheet, Alert
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function App() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Clothing");
  const [language, setLanguage] = useState("Hinglish");
  const [style, setStyle] = useState("Premium");
  const [video, setVideo] = useState(null);
  const [photos, setPhotos] = useState([]);

  async function pickVideo() {
    const r = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["videos"],
      quality: 1
    });
    if (!r.canceled) setVideo(r.assets[0]);
  }

  async function pickPhotos() {
    const r = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      quality: 1
    });
    if (!r.canceled) setPhotos(r.assets);
  }

  function createReel() {
    if (!name.trim()) {
      Alert.alert("Business name required");
      return;
    }
    if (!video) {
      Alert.alert("Please select a video first");
      return;
    }
    Alert.alert(
      "Reel request ready!",
      "Business: " + name +
      "\nCategory: " + category +
      "\nLanguage: " + language +
      "\nStyle: " + style +
      "\nPhotos: " + photos.length +
      "\n\nNext step: Connect AI video rendering."
    );
  }

  const chip = (value, selected, action) => (
    <Pressable onPress={action}
      style={[s.chip, selected && s.active]}>
      <Text style={{color:"white"}}>{value}</Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={s.screen}>
      <ScrollView contentContainerStyle={s.body}>
        <Text style={s.logo}>🎬 DukaanReel AI</Text>
        <Text style={s.tag}>YOUR BUSINESS. YOUR REEL. ZERO EDITING.</Text>

        <View style={s.hero}>
          <Text style={s.heading}>Make your business famous!</Text>
          <Text style={s.sub}>Create professional Reels without editing skills.</Text>
        </View>

        <Text style={s.section}>1. Business Details</Text>
        <TextInput
          style={s.input}
          placeholder="Enter your business name"
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
        />

        <Text style={s.label}>Business Category</Text>
        <View style={s.wrap}>
          {["Clothing","Restaurant","Salon","Grocery","Cleaning","Real Estate","Other"].map(x =>
            chip(x, category===x, ()=>setCategory(x))
          )}
        </View>

        <Text style={s.section}>2. Upload Content</Text>
        <Pressable style={s.upload} onPress={pickVideo}>
          <Text style={s.uploadText}>🎥  {video ? "Video Selected ✓" : "Choose Your Video"}</Text>
        </Pressable>

        <Pressable style={s.upload} onPress={pickPhotos}>
          <Text style={s.uploadText}>📸  Add Product Photos ({photos.length})</Text>
        </Pressable>

        <Text style={s.section}>3. Reel Settings</Text>
        <Text style={s.label}>Select Language</Text>
        <View style={s.wrap}>
          {["Hindi","Punjabi","Hinglish","English"].map(x =>
            chip(x, language===x, ()=>setLanguage(x))
          )}
        </View>

        <Text style={s.label}>Select Reel Style</Text>
        <View style={s.wrap}>
          {["Premium","Trending","Offer / Sale","Product Showcase"].map(x =>
            chip(x, style===x, ()=>setStyle(x))
          )}
        </View>

        <Pressable style={s.button} onPress={createReel}>
          <Text style={s.buttonText}>✨ CREATE MY REEL</Text>
        </Pressable>

        <Text style={s.footer}>DukaanReel AI · Version 0.1</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen:{flex:1,backgroundColor:"#0B1020"},
  body:{padding:20,paddingBottom:40},
  logo:{fontSize:27,fontWeight:"bold",color:"white",marginTop:15},
  tag:{color:"#A7ABFF",fontSize:10,marginTop:5,letterSpacing:1},
  hero:{backgroundColor:"#202B4B",padding:20,borderRadius:18,marginVertical:24},
  heading:{color:"white",fontSize:22,fontWeight:"bold"},
  sub:{color:"#CBD5E1",marginTop:8,fontSize:13},
  section:{color:"white",fontSize:18,fontWeight:"bold",marginTop:20,marginBottom:12},
  label:{color:"#CBD5E1",marginBottom:9,marginTop:8},
  input:{backgroundColor:"#1C2740",color:"white",padding:15,borderRadius:12},
  wrap:{flexDirection:"row",flexWrap:"wrap"},
  chip:{backgroundColor:"#26334F",padding:11,borderRadius:20,margin:4},
  active:{backgroundColor:"#565CEB"},
  upload:{backgroundColor:"#1C2740",padding:19,borderRadius:13,marginBottom:10,borderWidth:1,borderColor:"#454F70"},
  uploadText:{color:"white",fontWeight:"bold"},
  button:{backgroundColor:"#565CEB",padding:19,borderRadius:14,alignItems:"center",marginTop:25},
  buttonText:{color:"white",fontWeight:"bold",fontSize:16},
  footer:{color:"#8490A8",textAlign:"center",marginTop:30}
});
