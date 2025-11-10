import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Image, 
  Alert,
  ScrollView,
  TouchableOpacity 
} from 'react-native';
import { styles } from './styles';

export default function HomeScreen() {
  const [voterName, setVoterName] = useState('');
  const [voterNIM, setVoterNIM] = useState('');
  const [hasVoted, setHasVoted] = useState(false);
  const [voteCount1, setVoteCount1] = useState(0);
  const [voteCount2, setVoteCount2] = useState(0);

  const candidate1 = {
    name: 'Kevin Adi Santoso',
    visi: 'Pasti Kerja',
    photo: require('@/assets/images/Foto CV.jpg')
  };

  const candidate2 = {
    name: 'Vinastya Bening Kirana',
    visi: 'Kita bangun empire Informatika',
    photo: require('@/assets/images/foto kandidat 2.jpg')
  };

  const handleVote = (candidateNumber: number) => {
    // Validasi input
    if (!voterName.trim() || !voterNIM.trim()) {
      Alert.alert(
        'Data Tidak Lengkap',
        'Silakan isi nama dan NIM terlebih dahulu!',
        [{ text: 'OK' }]
      );
      return;
    }

    if (hasVoted) {
      Alert.alert(
        'Sudah Voting',
        'Anda sudah melakukan voting sebelumnya!',
        [{ text: 'OK' }]
      );
      return;
    }

    const candidateName = candidateNumber === 1 ? candidate1.name : candidate2.name;

    Alert.alert(
      'Konfirmasi Vote',
      `Apakah Anda yakin memilih ${candidateName}?\n\nNama: ${voterName}\nNIM: ${voterNIM}`,
      [
        {
          text: 'Batal',
          style: 'cancel'
        },
        {
          text: 'Ya, Vote!',
          onPress: () => {
            if (candidateNumber === 1) {
              setVoteCount1(voteCount1 + 1);
            } else {
              setVoteCount2(voteCount2 + 1);
            }
            setHasVoted(true);
            Alert.alert(
              'Berhasil!',
              `Terima kasih ${voterName}! Vote Anda untuk ${candidateName} telah tersimpan.`,
              [{ text: 'OK' }]
            );
          }
        }
      ]
    );
  };

  const resetVote = () => {
    Alert.alert(
      'Reset Voting',
      'Apakah Anda yakin ingin reset dan vote lagi?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Ya, Reset',
          onPress: () => {
            setHasVoted(false);
            setVoterName('');
            setVoterNIM('');
            Alert.alert('Reset Berhasil', 'Silakan vote kembali!');
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerGradient}>
          <Text style={styles.headerIcon}>🏆</Text>
          <Text style={styles.title}>PEMILIHAN</Text>
          <Text style={styles.titleMain}>KETUA HIMPUNAN</Text>
          <Text style={styles.titleMain}>INFORMATIKA</Text>
          <View style={styles.periodeBadge}>
            <Text style={styles.periodeText}>PERIODE 2025-2026</Text>
          </View>
        </View>
      </View>

      {/* Form Input */}
      <View style={styles.formContainer}>
        <View style={styles.formHeader}>
          <Text style={styles.formIcon}>👤</Text>
          <Text style={styles.formTitle}>Data Pemilih</Text>
        </View>
        
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Nama Lengkap</Text>
          <TextInput
            style={[styles.input, !hasVoted && styles.inputActive]}
            placeholder="Masukkan nama lengkap Anda"
            placeholderTextColor="#999"
            value={voterName}
            onChangeText={setVoterName}
            editable={!hasVoted}
          />
        </View>

        <View style={styles.inputWrapper}>
          <Text style={styles.label}>NIM</Text>
          <TextInput
            style={[styles.input, !hasVoted && styles.inputActive]}
            placeholder="Masukkan NIM Anda"
            placeholderTextColor="#999"
            value={voterNIM}
            onChangeText={setVoterNIM}
            keyboardType="numeric"
            editable={!hasVoted}
          />
        </View>
      </View>

      {/* Kandidat */}
      <View style={styles.candidatesSection}>
        <Text style={styles.sectionTitle}>PILIH KANDIDAT ANDA</Text>
        
        {/* Kandidat 1 */}
        <View style={[styles.candidateCard, styles.candidate1Card]}>
          <View style={styles.candidateNumberBadge}>
            <Text style={styles.candidateNumberText}>01</Text>
          </View>
          
          <View style={styles.imageContainer}>
            <View style={styles.imageFrame}>
              <Image 
                source={candidate1.photo}
                style={styles.candidateImage}
              />
            </View>
            <View style={styles.voteCountBadge}>
              <Text style={styles.voteCountIcon}>⭐</Text>
              <Text style={styles.voteCountText}>{voteCount1}</Text>
            </View>
          </View>
          
          <View style={styles.candidateInfo}>
            <Text style={styles.candidateName}>{candidate1.name}</Text>
            <View style={styles.visiContainer}>
              <Text style={styles.visiIcon}>💡</Text>
              <Text style={styles.candidateVisi}>{candidate1.visi}</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            style={[styles.voteButton, styles.voteButton1, hasVoted && styles.voteButtonDisabled]}
            onPress={() => handleVote(1)}
            disabled={hasVoted}
            activeOpacity={0.7}
          >
            <Text style={styles.voteButtonText}>
              {hasVoted ? '🔒 TERKUNCI' : '✓ PILIH SAYA'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.vsDivider}>
          <View style={styles.vsCircle}>
            <Text style={styles.vsText}>VS</Text>
          </View>
        </View>

        {/* Kandidat 2 */}
        <View style={[styles.candidateCard, styles.candidate2Card]}>
          <View style={styles.candidateNumberBadge}>
            <Text style={styles.candidateNumberText}>02</Text>
          </View>
          
          <View style={styles.imageContainer}>
            <View style={styles.imageFrame}>
              <Image 
                source={candidate2.photo}
                style={styles.candidateImage}
              />
            </View>
            <View style={styles.voteCountBadge}>
              <Text style={styles.voteCountIcon}>⭐</Text>
              <Text style={styles.voteCountText}>{voteCount2}</Text>
            </View>
          </View>
          
          <View style={styles.candidateInfo}>
            <Text style={styles.candidateName}>{candidate2.name}</Text>
            <View style={styles.visiContainer}>
              <Text style={styles.visiIcon}>💡</Text>
              <Text style={styles.candidateVisi}>{candidate2.visi}</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            style={[styles.voteButton, styles.voteButton2, hasVoted && styles.voteButtonDisabled]}
            onPress={() => handleVote(2)}
            disabled={hasVoted}
            activeOpacity={0.7}
          >
            <Text style={styles.voteButtonText}>
              {hasVoted ? '🔒 TERKUNCI' : '✓ PILIH SAYA'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Status */}
      <View style={styles.bottomSection}>
        {/* Status Card */}
        <View style={[styles.statusCard, hasVoted && styles.statusCardVoted]}>
          <Text style={styles.statusIcon}>{hasVoted ? '✅' : '⏳'}</Text>
          <Text style={styles.statusTitle}>
            {hasVoted ? 'SUDAH VOTING' : 'BELUM VOTING'}
          </Text>
          <Text style={styles.statusSubtitle}>
            {hasVoted 
              ? `Terima kasih, ${voterName}!` 
              : 'Silakan isi data dan pilih kandidat'}
          </Text>
        </View>

        {/* Total Votes */}
        <View style={styles.totalVotesCard}>
          <Text style={styles.totalVotesNumber}>{voteCount1 + voteCount2}</Text>
          <Text style={styles.totalVotesLabel}>TOTAL SUARA MASUK</Text>
          
          {/* Vote Bar */}
          {(voteCount1 + voteCount2) > 0 && (
            <View style={styles.voteBarContainer}>
              <View style={styles.voteBar}>
                <View 
                  style={[
                    styles.voteBarFill1, 
                    { width: `${(voteCount1 / (voteCount1 + voteCount2)) * 100}%` }
                  ]} 
                />
                <View 
                  style={[
                    styles.voteBarFill2, 
                    { width: `${(voteCount2 / (voteCount1 + voteCount2)) * 100}%` }
                  ]} 
                />
              </View>
              <View style={styles.voteBarLabels}>
                <Text style={styles.voteBarLabel1}>
                  {Math.round((voteCount1 / (voteCount1 + voteCount2)) * 100)}%
                </Text>
                <Text style={styles.voteBarLabel2}>
                  {Math.round((voteCount2 / (voteCount1 + voteCount2)) * 100)}%
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Reset */}
        {hasVoted && (
          <TouchableOpacity 
            style={styles.resetButton}
            onPress={resetVote}
            activeOpacity={0.8}
          >
            <Text style={styles.resetButtonIcon}>🔄</Text>
            <Text style={styles.resetButtonText}>RESET & VOTE LAGI</Text>
          </TouchableOpacity>
        )}
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Informatika! Jaya! Jaya! Jaya!</Text>
      </View>
    </ScrollView>
  );
}
