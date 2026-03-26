import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/src/components/themed-text';
import { ThemedView } from '@/src/components/themed-view';
import { useRouter, useLocalSearchParams } from 'expo-router';

// Keep a small track catalog here (same ids as HomePage)
const TRACKS = [
  { id: '1', title: 'Praiseful Night', artist: 'Gospel Music', artwork: require('@/assets/images/4010046981283227861.jpg') },
];

const PLAYLISTS: Record<string, { id: string; name: string; tracks: string[] }> = {
  '1': { id: '1', name: 'Morning Mix', tracks: ['1', '2'] },
  '2': { id: '2', name: 'Evening Chill', tracks: ['3', '4'] },
};

export default function PlaylistPage() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const playlistId = String(params.playlistId ?? '1');
  const playlist = PLAYLISTS[playlistId] ?? { id: '1', name: 'Unknown', tracks: [] };

  const playlistTracks = TRACKS.filter((t) => playlist.tracks.includes(t.id));

  return (
    <ThemedView style={styles.root}>
      <View style={styles.headerRow}>
        <Pressable onPress={() => router.back()}>
          <ThemedText type="link">Back</ThemedText>
        </Pressable>
        <ThemedText type="title">{playlist.name}</ThemedText>
        <View style={{ width: 48 }} />
      </View>

      <FlatList
        data={playlistTracks}
        keyExtractor={(t) => t.id}
        renderItem={({ item }) => (
          <Pressable style={styles.item} onPress={() => router.push({ pathname: '/LandingPage', params: { trackId: item.id } })}>
            <Image source={item.artwork} style={styles.artwork} />
            <View style={styles.info}>
              <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
              <ThemedText style={styles.artist}>{item.artist}</ThemedText>
            </View>
          </Pressable>
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: 18 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  item: { flexDirection: 'row', gap: 12, alignItems: 'center', padding: 10, borderRadius: 10, backgroundColor: '#f2f2f2', marginBottom: 10 },
  artwork: { width: 64, height: 64, borderRadius: 8 },
  info: { flex: 1 },
  artist: { color: '#6b6f72' },
});
