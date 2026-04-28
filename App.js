import { Ionicons } from '@expo/vector-icons';
import { FlatList, Image, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// --- 畫面 1: 聊天列表 ---
const ChatListScreen = ({ navigation }) => {
  const stories = [
    { id: '0', name: '你的動態', img: 'https://picsum.photos/200' },
    { id: '1', name: '雷家瑀', img: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: '林子恩', img: 'https://i.pravatar.cc/150?u=2' },
    { id: '3', name: '林沛穎', img: 'https://i.pravatar.cc/150?u=3' },
    { id: '4', name: '成品安', img: 'https://i.pravatar.cc/150?u=4' },
  ];

  const chats = [
    { id: '1', name: '雷家瑀', msg: '今天午餐吃什麼？', time: '10:30', img: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: '林子恩', msg: '明天早上要上課嗎？', time: '昨天', img: 'https://i.pravatar.cc/150?u=2' },
    { id: '3', name: '林沛穎', msg: '下個禮拜要交報告', time: '星期二', img: 'https://i.pravatar.cc/150?u=3' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* 搜尋欄 */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#8E8E93" />
        <TextInput placeholder="搜尋" style={styles.searchInput} placeholderTextColor="#8E8E93" />
      </View>

      <FlatList
        ListHeaderComponent={() => (
          <View style={styles.storyContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {stories.map(s => (
                <View key={s.id} style={styles.storyItem}>
                  <View>
                    <Image source={{ uri: s.img }} style={[styles.storyAvatar, s.id === '0' ? null : styles.storyBorder]} />
                    {s.id !== '0' && <View style={styles.onlineDot} />}
                  </View>
                  <Text style={styles.storyName} numberOfLines={1}>{s.name}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}
        data={chats}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.chatItem} 
            onPress={() => navigation.navigate('ChatDetail', { name: item.name })}
          >
            <Image source={{ uri: item.img }} style={styles.avatar} />
            <View style={styles.chatInfo}>
              <View style={styles.chatHeader}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.timeText}>{item.time}</Text>
              </View>
              <Text style={styles.msg} numberOfLines={1}>{item.msg}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

// --- 畫面 2: 聊天詳情 (增加輸入框合理化) ---
const ChatDetailScreen = () => (
  <KeyboardAvoidingView 
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    keyboardVerticalOffset={90}
    style={{ flex: 1, backgroundColor: '#fff' }}
  >
    <ScrollView style={styles.chatDetailContainer}>
      <View style={styles.receivedBubble}>
        <Text style={styles.receivedText}>今天午餐吃什麼</Text>
      </View>
      <View style={styles.sentBubble}>
        <Text style={styles.sentText}>吃全家</Text>
      </View>
    </ScrollView>
    
    {/* 增加底部輸入欄位 */}
    <View style={styles.inputContainer}>
      <Ionicons name="add-circle" size={24} color="#0084FF" />
      <TextInput style={styles.inputField} placeholder="Aa" />
      <Ionicons name="send" size={24} color="#0084FF" />
    </View>
  </KeyboardAvoidingView>
);

// --- 導覽結構與樣式修正 ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerProfile: { width: 34, height: 34, borderRadius: 17, marginLeft: 15 },
  searchBar: { 
    flexDirection: 'row', 
    backgroundColor: '#F0F0F0', 
    marginHorizontal: 15, 
    marginVertical: 10,
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 20, 
    alignItems: 'center' 
  },
  searchInput: { marginLeft: 8, fontSize: 16, flex: 1 },
  storyContainer: { paddingVertical: 10, paddingLeft: 15 },
  storyItem: { alignItems: 'center', marginRight: 15, width: 65 },
  storyAvatar: { width: 60, height: 60, borderRadius: 30 },
  storyBorder: { borderWidth: 2, borderColor: '#0084FF' }, // 修正原本的錯誤屬性
  storyName: { fontSize: 12, marginTop: 5, color: '#65676B', textAlign: 'center' },
  onlineDot: { 
    width: 14, height: 14, borderRadius: 7, 
    backgroundColor: '#42B72A', position: 'absolute', 
    bottom: 2, right: 2, borderWidth: 2, borderColor: '#fff' 
  },
  chatItem: { flexDirection: 'row', paddingHorizontal: 15, paddingVertical: 12, alignItems: 'center' },
  avatar: { width: 60, height: 60, borderRadius: 30 },
  chatInfo: { marginLeft: 12, flex: 1 },
  chatHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 16, fontWeight: 'bold' },
  timeText: { fontSize: 12, color: '#8E8E93' },
  msg: { color: '#65676B', marginTop: 2, fontSize: 14 },
  
  chatDetailContainer: { flex: 1, padding: 15 },
  receivedBubble: { backgroundColor: '#F0F0F0', padding: 12, borderRadius: 18, alignSelf: 'flex-start', maxWidth: '75%', marginBottom: 10 },
  receivedText: { fontSize: 16 },
  sentBubble: { backgroundColor: '#0084FF', padding: 12, borderRadius: 18, alignSelf: 'flex-end', maxWidth: '75%' },
  sentText: { color: '#fff', fontSize: 16 },
  
  inputContainer: { 
    flexDirection: 'row', padding: 10, alignItems: 'center', 
    borderTopWidth: 1, borderTopColor: '#EEE', marginBottom: Platform.OS === 'ios' ? 20 : 0 
  },
  inputField: { 
    flex: 1, backgroundColor: '#F0F0F0', borderRadius: 20, 
    paddingHorizontal: 15, paddingVertical: 8, marginHorizontal: 10 
  }
});