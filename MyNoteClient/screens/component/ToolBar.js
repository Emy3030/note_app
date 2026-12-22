import { View } from "react-native/types_generated/index";

export default function ToolBar() {
  const renderMainTools = () => (
    <View key="main-tools" style={styles.fullWidthToolbar}>
      <TouchableOpacity style={styles.toolButton}>
        <MaterialIcons name="mic-none" size={26} color="#555" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.toolButton}>
        <Feather name="image" size={26} color="#555" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.toolButton}>
        <MaterialCommunityIcons name="draw" size={26} color="#555" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.toolButton}>
        <MaterialCommunityIcons
          name="checkbox-marked-outline"
          size={26}
          color="#555"
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.toolButton}
        onPress={() => setShowFormatting(true)}
      >
        <MaterialIcons name="format-color-text" size={26} color="#555" />
      </TouchableOpacity>
    </View>
  );

  const renderFormattingTools = () => (
    <View key="format-tools" style={styles.formattingContainer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.toolbarScroll}
      >
        <TouchableOpacity style={styles.toolButton}>
          <MaterialCommunityIcons name="marker" size={26} color="#555" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <MaterialCommunityIcons
            name="format-header-1"
            size={30}
            color="#555"
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <MaterialCommunityIcons
            name="format-header-2"
            size={30}
            color="#555"
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <MaterialCommunityIcons
            name="format-header-3"
            size={30}
            color="#555"
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <Feather name="bold" size={26} color="#555" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <Feather name="italic" size={26} color="#555" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <Feather name="underline" size={26} color="#555" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <Feather name="list" size={26} color="#555" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <MaterialIcons name="format-list-numbered" size={26} color="#555" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <MaterialCommunityIcons name="minus" size={26} color="#555" />
        </TouchableOpacity>
      </ScrollView>
      <View style={styles.fixedCloseContainer}>
        <TouchableOpacity
          style={styles.toolButton}
          onPress={() => setShowFormatting(false)}
        >
          <AntDesign name="close" size={30} color="#555" />
        </TouchableOpacity>
      </View>
    </View>
  );


  return(
    <View>

    </View>
  );
}
