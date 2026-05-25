import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAudio } from '../contexts/AudioContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { DesignSystem as ds } from '../design/system';

const { width } = Dimensions.get('window');

export default function PlayerScreen({ navigation }: any) {
  const {
    currentTrack, isPlaying, isLoading, isBuffering, currentTime, duration, error,
    pauseTrack, resumeTrack, stopTrack, seekTo, skipForward, skipBackward
  } = useAudio();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [repeat, setRepeat] = useState<'none'|'one'|'all'>('none');
  const [progress, setProgress] = useState(0);

  useEffect(() => { if (duration > 0) setProgress(currentTime / duration); }, [currentTime, duration]);

  const fmt = (ms: number) => {
    const s = Math.floor(ms/1000);
    const m = Math.floor(s/60);
    const sec = s%60;
    return `${m}:${sec<10?'0':''}${sec}`;
  };

  const handleSeek = (x: number) => {
    const r = Math.max(0, Math.min(1, x/(width-48)));
    seekTo(r*duration);
  };

  if (!currentTrack) {
    return (
      <SafeAreaView style={styles.base}>
        <LinearGradient colors={['#064E3B','#022C22']} style={styles.grad}>
          <View style={styles.empty}>
            <Text style={{fontSize:64}}>🎵</Text>
            <Text style={{color:'white',fontSize:18,marginTop:16,textAlign:'center'}}>Aucune piste en cours</Text>
            <Text style={{color:'#A7F3D0',fontSize:14,marginTop:8,textAlign:'center'}}>Retournez à l'accueil et{'\n'}sélectionnez un prêche</Text>
            <TouchableOpacity onPress={()=>navigation.goBack()} style={styles.backBtn}>
              <Text style={{color:'#34D399',fontSize:16}}>← Retour à l'accueil</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.base}>
      <LinearGradient colors={['#064E3B','#022C22']} style={styles.grad}>
        <View style={styles.header}>
          <TouchableOpacity onPress={()=>navigation.goBack()}><Text style={{fontSize:28,color:'white'}}>↓</Text></TouchableOpacity>
          <View style={{alignItems:'center'}}>
            <Text style={{color:'white',fontSize:14,fontWeight:'600'}}>Lecture en cours</Text>
            {isBuffering && <Text style={{color:'#FCD34D',fontSize:11}}>Buffering...</Text>}
          </View>
          <TouchableOpacity onPress={stopTrack}><Text style={{fontSize:24,color:'white'}}>✕</Text></TouchableOpacity>
        </View>

        <View style={styles.art}>
          <View style={[styles.artInner, isPlaying && styles.artPlaying]}>
            {isBuffering ? <Text style={{fontSize:40}}>⏳</Text> : <Text style={{fontSize:80}}>📖</Text>}
          </View>
        </View>

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>{currentTrack.title}</Text>
          <Text style={styles.artist}>🎙️ {currentTrack.artist}</Text>
          {error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>❌ {error}</Text>
            </View>
          )}
        </View>

        <View style={styles.prog}>
          <TouchableOpacity style={styles.progBg} onPress={e => handleSeek(e.nativeEvent.locationX)} activeOpacity={0.8}>
            <View style={[styles.progFill,{width:`${progress*100}%`}]} />
          </TouchableOpacity>
          <View style={styles.timeRow}><Text style={styles.time}>{fmt(currentTime)}</Text><Text style={styles.time}>{fmt(duration)}</Text></View>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity onPress={()=>setRepeat(repeat==='none'?'one':repeat==='one'?'all':'none')}>
            <Text style={[styles.ctrlIcon,repeat!=='none'&&{color:'#34D399'}]}>{repeat==='one'?'🔂':'🔁'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>skipBackward(10)}>
            <Text style={styles.skipIcon}>⏪</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.playBtn} onPress={isPlaying?pauseTrack:resumeTrack}>
            <Text style={styles.playIcon}>{isLoading||isBuffering?'⏳':isPlaying?'⏸️':'▶️'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>skipForward(10)}>
            <Text style={styles.skipIcon}>⏩</Text>
          </TouchableOpacity>
          <TouchableOpacity><Text style={styles.ctrlIcon}>🔀</Text></TouchableOpacity>
        </View>

        <View style={styles.actions}>
          <Action icon={isFavorite(currentTrack.id)?'❤️':'🤍'} label="Favoris" onPress={()=>toggleFavorite(currentTrack.id)} />
          <Action icon="📥" label="Télécharger" onPress={()=>{}} />
          <Action icon="📤" label="Partager" onPress={()=>{}} />
          <Action icon="⚡" label="Vitesse" onPress={()=>{}} />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

function Action({ icon, label, onPress }: { icon: string; label: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={{alignItems:'center',gap:4}} onPress={onPress}>
      <Text style={{fontSize:24}}>{icon}</Text>
      <Text style={{color:'rgba(255,255,255,0.7)',fontSize:12}}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1 }, grad: { flex: 1, paddingHorizontal: 24, paddingBottom: 32 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backBtn: { marginTop: 24, padding: 12, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, marginBottom: 32 },
  art: { alignItems: 'center', marginBottom: 32 },
  artInner: {
    width: width*0.6, height: width*0.6, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)',
  },
  artPlaying: { borderColor: '#34D399' },
  info: { alignItems: 'center', marginBottom: 32, paddingHorizontal: 16 },
  title: { color: 'white', fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  artist: { color: '#D1FAE5', fontSize: 16, marginBottom: 12 },
  errorBox: { backgroundColor: 'rgba(239,68,68,0.2)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, marginTop: 8 },
  errorText: { color: '#FCA5A5', fontSize: 13, textAlign: 'center' },
  prog: { marginBottom: 32 },
  progBg: { height: 6, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 3, justifyContent: 'center' },
  progFill: { height: '100%', backgroundColor: '#34D399', borderRadius: 3 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  time: { color: 'rgba(255,255,255,0.7)', fontSize: 13 },
  controls: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  ctrlIcon: { fontSize: 22, color: 'white' },
  skipIcon: { fontSize: 28, color: 'white' },
  playBtn: { width: 76, height: 76, borderRadius: 38, backgroundColor: '#34D399', justifyContent: 'center', alignItems: 'center' },
  playIcon: { fontSize: 34 },
  actions: { flexDirection: 'row', justifyContent: 'space-around' },
});
