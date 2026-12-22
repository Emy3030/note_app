import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const PURPLE = '#4B0B52';

export default function Onboarding() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      {/* Status Bar */}
      <StatusBar backgroundColor="#DDE1EE" barStyle="dark-content" />

      <View style={styles.card}>
        {/* Header */}
        <Text style={{ fontSize: 30, fontWeight: '900' }}>
          Welcome to <Text style={{ color: '#6C63FF' }}>Stride</Text>
          <Text style={{ color: '#fff ' }}>Note</Text>
        </Text>

        <Text style={styles.subtitle}>
          Capture what's on your mind & get a reminder later at the right place
          or time.
        </Text>

        {/* Illustration */}
        <Image
          source={require('../../assets/noteImage/Notebook-rafiki.png')}
          style={styles.image}
          resizeMode="contain"
        />

        {/* Input */}
        <TextInput
          placeholder="Email, Phone Number"
          placeholderTextColor="#9E9E9E"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />
        <View
          style={[
            styles.passwordContainer,
            {
              opacity: email.trim() !== '' ? 1 : 0,
            },
          ]}
        >
          <TextInput
            placeholder="Password"
            placeholderTextColor="#9E9E9E"
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Sign In Button */}
        <TouchableOpacity style={styles.signInBtn}>
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>

        {/* OR Divider */}
        <View style={styles.orContainer}>
          <View style={styles.line} />

          <Text style={styles.orText}>Or</Text>

          <View style={styles.line} />
        </View>

        {/* Google Button */}
        <TouchableOpacity style={styles.googleBtn}>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png',
            }}
            style={styles.googleIcon}
          />

          <Text style={styles.googleText}>Sign in with Google</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#DDE1EE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    width: '100%',
    backgroundColor: '#a79ea0',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: height * 0.09,
    paddingBottom: 35,
  },

  title: {
    fontSize: width * 0.095,
    fontWeight: '700',
    color: '#067dfd',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: width * 0.043,
    fontWeight: '500',
    color: '#030303c1',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: height * 0.03,
    width: '90%',
  },

  image: {
    width: width * 0.92,
    height: height * 0.30,
    marginBottom: height * 0.04,
  },

  input: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: '#D3D3D3',
    paddingVertical: 12,
    fontSize: width * 0.043,
    marginBottom: 25,
    color: '#000',
  },
  passwordContainer: {
  width: '100%',
},

  signInBtn: {
    width: '100%',
    backgroundColor: '#5458c5b6',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 28,
  },

  signInText: {
    color: '#fff',
    fontSize: width * 0.052,
    fontWeight: '700',
  },

  orContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#D8D8D8',
  },

  orText: {
    marginHorizontal: 10,
    color: '#999',
    fontSize: width * 0.04,
  },

  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingVertical: 14,
    width: '100%',
  },

  googleIcon: {
    width: 22,
    height: 22,
    marginRight: 10,
  },

  googleText: {
    fontSize: width * 0.04,
    color: '#444',
    fontWeight: '500',
  },
});

// import React, { useRef, useState } from 'react';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   Image,
//   TouchableOpacity,
//   Dimensions,
// } from 'react-native';

// const { width, height } = Dimensions.get('window');

// const Themes = {
//   light: { text: '#494949', dot: '#ccc' },
// };

// const slides = [
//   {
//     id: 1,
//     titleClon: 'Good bye ',
//     title: 'book & pen',
//     subtitle: 'Create, edit and organize all your ideas in one place.',
//     image: require('../../assets/noteImage/book_and_phone.jpg'),
//     style: {
//       sBackgroundColor: { backgroundColor: '#CFC49B' },
//       imageSize: {
//         width: width * 1,
//         height: height * 0.4,
//         resizeMode: 'cover',
//       },
//       titleStyleClon: { fontSize: 63, marginRight: 10 },
//       titleStyle: {
//         fontSize: 45,
//         fontWeight: '900',
//         lineHeight: 48,
//         marginBottom: 10,
//         fontFamily: 'serif',
//       },
//       subtitleSec: { fontSize: 20, textAlign: 'center', width: '100%', paddingTop: 10, marginBottom: 20 },
//     },
//   },
//   {
//     id: 2,
//     title: 'Welcome to StrideNote',
//     subtitleLines: [
//       "Capture what's on your mind & get a reminder later at the right place or time.",
//       'You can also add voice memo & other features.',
//     ],
//     image: require('../../assets/noteImage/couple-chatting.png'),
//     style: {
//       sBackgroundColor: { backgroundColor: '#D9F3ED' },
//       imageSize: {
//         width: width * 0.9,
//         height: height * 0.4,
//         resizeMode: 'contain',
//       },
//       titleStyle: { fontSize: 33, fontWeight: '900', height: 60 },
//       subtitleSec: { fontSize: 17, height: 70, textAlign: 'center', width: '100%', paddingTop: 10 },
//     },
//   },
// ];

// export default function Onboarding({ navigation }) {
//   // Hardcoded to light theme for display independence
//   const theme = Themes['light'];

//   const [currentIndex, setCurrentIndex] = useState(0);
//   const flatListRef = useRef();
//   const [typedLines, setTypedLines] = useState([]);
//   const typingIndex = useRef(0);
//   const charIndex = useRef(0);
//   const typingInterval = useRef(null);

//   const handleScroll = event => {
//     const index = Math.round(event.nativeEvent.contentOffset.x / width);
//     if (index !== currentIndex) {
//       setCurrentIndex(index);
//       if (index === 1) {
//         startTypingAnimation();
//       } else {
//         clearInterval(typingInterval.current);
//         setTypedLines([]);
//       }
//     }
//   };

//   const startTypingAnimation = () => {
//     const linesArray = slides[1].subtitleLines;
//     setTypedLines(Array(linesArray.length).fill(''));
//     typingIndex.current = 0;
//     charIndex.current = 0;
//     clearInterval(typingInterval.current);

//     typingInterval.current = setInterval(() => {
//       const currentLineText = linesArray[typingIndex.current];
//       if (!currentLineText) {
//         clearInterval(typingInterval.current);
//         return;
//       }
//       if (charIndex.current < currentLineText.length) {
//         setTypedLines(prev => {
//           const updated = [...prev];
//           updated[typingIndex.current] = currentLineText.substring(0, charIndex.current + 1);
//           return updated;
//         });
//         charIndex.current++;
//       } else {
//         if (typingIndex.current < linesArray.length - 1) {
//           typingIndex.current++;
//           charIndex.current = 0;
//         } else {
//           clearInterval(typingInterval.current);
//         }
//       }
//     }, 40);
//   };

//   const goNext = () => {
//     if (currentIndex < slides.length - 1) {
//       flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
//     } else {
//       navigation.replace('Home');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={slides}
//         horizontal
//         pagingEnabled
//         showsHorizontalScrollIndicator={false}
//         onMomentumScrollEnd={handleScroll}
//         renderItem={({ item }) => (
//           <SafeAreaView
//             edges={['top']}
//             style={[styles.page, item.style.sBackgroundColor]}
//             key={item.id}
//           >
//             <Text style={[item.style.titleStyle, { color: theme.text }]}>
//               <Text style={item.style.titleStyleClon}>{item.titleClon}</Text>
//               {item.title}
//             </Text>
//             <Image source={item.image} style={[styles.image, item.style.imageSize]} />
//             <View style={styles.subtitleWrapper}>
//               {item.subtitleLines ? (
//                 typedLines.map((line, i) => (
//                   <Text key={i} style={[item.style.subtitleSec, { color: theme.text }]}>{line}</Text>
//                 ))
//               ) : (
//                 <Text style={[item.style.subtitleSec, { color: theme.text }]}>{item.subtitle}</Text>
//               )}
//             </View>
//           </SafeAreaView>
//         )}
//         keyExtractor={item => item.id.toString()}
//         ref={flatListRef}
//       />

//       <View style={styles.pagination}>
//         {slides.map((_, index) => (
//           <View key={index} style={[styles.dot, { backgroundColor: theme.dot }, currentIndex === index && styles.activeDot]} />
//         ))}
//       </View>

//       <TouchableOpacity style={styles.button} onPress={goNext}>
//         <Text style={styles.buttonText}>{currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: 'white' },
//   page: { width: width, flex: 1, paddingTop: 100, alignItems: 'center', justifyContent: 'flex-start' },
//   image: { marginVertical: 20 },
//   subtitleWrapper: { minHeight: 120, justifyContent: 'center', width: '100%', paddingHorizontal: 20 },
//   pagination: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20, marginTop: 10 },
//   dot: { height: 10, width: 10, borderRadius: 5, marginHorizontal: 5 },
//   activeDot: { backgroundColor: '#6C63FF', width: 25 },
//   button: { backgroundColor: '#6C63FF', paddingVertical: 15, marginHorizontal: 40, borderRadius: 30, marginBottom: 40, elevation: 5 },
//   buttonText: { color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: '600', letterSpacing: 0.5 },
// });
