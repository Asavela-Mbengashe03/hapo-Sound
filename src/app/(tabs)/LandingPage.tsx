import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { ThemedText } from '@/src/components/themed-text';
import { ThemedView } from '@/src/components/themed-view';

type Track = {
	title: string;
	artist: string;
	duration: number; // seconds
	artwork: any;
};

const TRACKS: Track[] = [
	{
		title: 'Summer Vibes',
		artist: 'Hapo Sound',
		duration: 192,
		artwork: require('@/assets/images/react-logo.png'),
	},
	{
		title: 'Chill Night',
		artist: 'Hapo Beats',
		duration: 210,
		artwork: require('@/assets/images/partial-react-logo.png'),
	},
];

function formatTime(s: number) {
	const mm = Math.floor(s / 60)
		.toString()
		.padStart(2, '0');
	const ss = Math.floor(s % 60)
		.toString()
		.padStart(2, '0');
	return `${mm}:${ss}`;
}

export default function LandingPage() {
	const [index, setIndex] = useState(0);
	const [playing, setPlaying] = useState(false);
	const [position, setPosition] = useState(0);
	const intervalRef = useRef<number | null>(null);

	const track = TRACKS[index];

	useEffect(() => {
		// reset position when track changes
		setPosition(0);
		setPlaying(false);
		return () => stopInterval();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [index]);

	useEffect(() => {
		if (playing) startInterval();
		else stopInterval();
		return () => stopInterval();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [playing]);

	const startInterval = () => {
		stopInterval();
		intervalRef.current = setInterval(() => {
			setPosition((p) => {
				if (p + 1 >= track.duration) {
					onNext();
					return 0;
				}
				return p + 1;
			});
		}, 1000) as unknown as number;
	};

	const stopInterval = () => {
		if (intervalRef.current) {
			clearInterval(intervalRef.current as unknown as number);
			intervalRef.current = null;
		}
	};

	const onToggle = () => setPlaying((v) => !v);

	const onNext = () => {
		setIndex((i) => (i + 1) % TRACKS.length);
	};

	const onPrev = () => {
		setIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);
	};

	const progress = Math.min(1, track.duration ? position / track.duration : 0);

	return (
		<ThemedView style={styles.root}>
			<ThemedText type="title" style={styles.header}>
				Hapo Sound
			</ThemedText>

			<Image source={track.artwork} style={styles.artwork} />

			<ThemedText type="defaultSemiBold" style={styles.trackTitle}>
				{track.title}
			</ThemedText>
			<ThemedText style={styles.artist}>{track.artist}</ThemedText>

			<View style={styles.progressRow}>
				<ThemedText>{formatTime(position)}</ThemedText>
				<View style={styles.progressBar}>
					<View style={[styles.progressFill, { flex: progress }]} />
					<View style={[styles.progressEmpty, { flex: 1 - progress }]} />
				</View>
				<ThemedText>{formatTime(track.duration)}</ThemedText>
			</View>

			<View style={styles.controlsRow}>
				<Pressable onPress={onPrev} style={styles.controlBtn}>
					<MaterialIcons name="skip-previous" size={36} color="#0a7ea4" />
				</Pressable>

				<Pressable onPress={onToggle} style={[styles.playBtn, styles.controlBtn]}>
					<MaterialIcons name={playing ? 'pause' : 'play-arrow'} size={44} color="#ffffff" />
				</Pressable>

				<Pressable onPress={onNext} style={styles.controlBtn}>
					<MaterialIcons name="skip-next" size={36} color="#0a7ea4" />
				</Pressable>
			</View>

			<View style={styles.footerRow}>
				<Pressable style={styles.footerBtn}>
					<MaterialIcons name="shuffle" size={20} color="#6b6f72" />
				</Pressable>
				<Pressable style={styles.footerBtn}>
					<MaterialIcons name="repeat" size={20} color="#6b6f72" />
				</Pressable>
			</View>
		</ThemedView>
	);
}

const styles = StyleSheet.create({
	root: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		padding: 24,
		gap: 12,
	},
	header: {
		fontSize: 22,
		marginBottom: 8,
	},
	artwork: {
		width: 260,
		height: 260,
		borderRadius: 8,
		marginBottom: 12,
		resizeMode: 'cover',
	},
	trackTitle: {
		fontSize: 20,
	},
	artist: {
		color: '#6b6f72',
		marginBottom: 12,
	},
	progressRow: {
		width: '100%',
		maxWidth: 560,
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	progressBar: {
		flex: 1,
		height: 8,
		borderRadius: 8,
		backgroundColor: '#e6e6e6',
		flexDirection: 'row',
		overflow: 'hidden',
		marginHorizontal: 8,
	},
	progressFill: {
		backgroundColor: '#0a7ea4',
	},
	progressEmpty: {
		backgroundColor: 'transparent',
	},
	controlsRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 18,
		marginTop: 18,
	},
	controlBtn: {
		padding: 8,
		alignItems: 'center',
		justifyContent: 'center',
	},
	playBtn: {
		backgroundColor: '#0a7ea4',
		width: 72,
		height: 72,
		borderRadius: 36,
	},
	footerRow: {
		flexDirection: 'row',
		gap: 18,
		marginTop: 18,
	},
	footerBtn: {
		padding: 8,
	},
});
