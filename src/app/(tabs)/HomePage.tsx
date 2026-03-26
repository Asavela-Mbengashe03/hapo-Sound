import React from 'react';
import { FlatList, Pressable, StyleSheet, View, Text } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

const TRACKS = [
  {
    id: '1',
    title: 'Praiseful Night',
    artist: 'Gospel Music',
    artwork: require('@/assets/images/4010046981283227861.jpg'),
  },
  {
    id: '2',
    title: 'Chill Groove',
    artist: 'Amapiano',
    artwork: require('@/assets/images/231b81ea-kabsa.png'),
  },
  {
    id: '3',
    title: 'Chill Night',
    artist: 'RnB Music',
    artwork: require('@/assets/images/1200x1200bf-60.jpg'),
  },
  {
    id: '4',
    title: 'Groovy Nights',
    artist: 'Hip Hop Music',
    artwork: require('@/assets/images/R-33073998-1738962470-3890.jpg'),
  },
];

const PLAYLISTS = [
  { id: '1', name: 'Daniel Ceasar', artwork: require('@/assets/artists/daniel-popsugar.jpg') },
  { id: '2', name: 'Odeal', artwork: require('@/assets/artists/Odeal-2-credit-Elliot-Hensford@2160x2700.jpg') },
  { id: '3', name: 'Brent Faiyaz', artwork: require('@/assets/artists/download (1).webp') },
  { id: '4', name: 'Giveon', artwork: require('@/assets/artists/download (2).webp') },
  { id: '5', name: 'Lady Du', artwork: require('@/assets/artists/download (4).webp') },
  { id: '6', name: 'Dj Maphorisa', artwork: require('@/assets/artists/download (3).webp') },
  { id: '7', name: 'Emtee', artwork: require('@/assets/artists/download (6).webp') },
  { id: '8', name: 'Sjava', artwork: require('@/assets/artists/download (5).webp') },
  { id: '9', name: 'Inkosi Yama Ndebele', artwork: require('@/assets/artists/download (7).webp') },

];

export default function HomePage() {
  const router = useRouter();

  const renderTrack = ({ item }: any) => (
    <Pressable
      style={styles.card}
      onPress={() => router.push({ pathname: '/LandingPage', params: { trackId: item.id } })}
    >
      <Image source={item.artwork} style={styles.artwork} />
      <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
      <Text style={styles.artist}>{item.artist}</Text>
    </Pressable>
  );

  return (
    <View style={styles.root}>
      <Text style={styles.header}>Library</Text>

      <Text style={styles.sectionTitle}>Artists </Text>
      <FlatList
        data={PLAYLISTS}
        keyExtractor={(p) => p.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.playlistList}
        renderItem={({ item }) => (
          <Pressable style={styles.playlistCard} onPress={() => router.push({ pathname: '/PlaylistPage', params: { playlistId: item.id } })}>
            <Image source={item.artwork} style={styles.playlistArtwork} />
            <Text style={styles.playlistName} numberOfLines={1}>{item.name}</Text>
          </Pressable>
        )}
      />


      <Text style={styles.sectionTitle}>Recently Added Playlists</Text>
      <FlatList
        data={TRACKS}
        renderItem={renderTrack}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      />
    </View>
    

  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000000ff',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 32,
    fontWeight: '900',
    marginBottom: 24,
    color: '#ffffffff',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
    color: '#ffffffff',
    borderRadius: 50,
  },
  horizontalList: {
    paddingBottom: 24,
  },
  playlistList: {
    paddingBottom: 12,
    marginBottom: 12,
  },
  playlistCard: {
    width: 120,
    marginRight: 12,
    alignItems: 'center',
  },
  playlistArtwork: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 6,
  },
  playlistName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fafafaff',
    textAlign: 'center',
  },

  card: {
    width: 250,
    marginRight: 12,
    borderRadius: 12,
    padding: 8,
    backgroundColor: '#11111188',
    alignItems: 'center',
  },

  artwork: {
    marginLeft: 10,
    width: 250,
    height: 260,
    borderRadius: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
    color: '#f5f1f1ff',
  },
  artist: {
    fontSize: 13,
    fontWeight: '500',
    color: '#fd8700ff',
  },
});
