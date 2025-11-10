import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  Button, 
  Image, 
  Alert,
  ScrollView,
  TouchableOpacity,
  Dimensions 
} from 'react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [voterName, setVoterName] = useState('');
  const [voterNIM, setVoterNIM] = useState('');
  const [hasVoted, setHasVoted] = useState(false);
  const [voteCount1, setVoteCount1] = useState(0);
  const [voteCount2, setVoteCount2] = useState(0);

  // Data kandidat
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
      {/* Header dengan Gradient Effect */}
      <View style={styles.header}>
        <View style={styles.headerGradient}>
          <Text style={styles.headerIcon}>🏆</Text>
          <Text style={styles.title}>PEMILIHAN</Text>
          <Text style={styles.titleMain}>KETUA HIMPUNAN</Text>
          <View style={styles.periodeBadge}>
            <Text style={styles.periodeText}>PERIODE 2025-2026</Text>
          </View>
        </View>
      </View>

      {/* Form Input Pemilih dengan Card Design */}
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

      {/* Kandidat Container dengan Layout Horizontal */}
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

        {/* VS Divider */}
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

      {/* Status dan Reset Section */}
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

        {/* Reset Button */}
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
      
      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Informatika! Jaya! Jaya! Jaya!</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  // Header Styles
  header: {
    backgroundColor: '#1a1a2e',
    paddingTop: 40,
    paddingBottom: 30,
    overflow: 'hidden',
  },
  headerGradient: {
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffd700',
    letterSpacing: 3,
    marginBottom: 5,
  },
  titleMain: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 2,
    textShadowColor: 'rgba(255, 215, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  periodeBadge: {
    backgroundColor: '#ffd700',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 15,
  },
  periodeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1a1a2e',
    letterSpacing: 1,
  },
  
  // Form Styles
  formContainer: {
    backgroundColor: '#ffffff',
    margin: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    borderLeftWidth: 4,
    borderLeftColor: '#6c5ce7',
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  formIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3436',
  },
  inputWrapper: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#636e72',
  },
  input: {
    borderWidth: 2,
    borderColor: '#dfe6e9',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
    color: '#2d3436',
  },
  inputActive: {
    borderColor: '#6c5ce7',
    backgroundColor: '#ffffff',
  },
  
  // Candidates Section
  candidatesSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3436',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 1,
  },
  
  // Candidate Card
  candidateCard: {
    backgroundColor: '#ffffff',
    borderRadius: 25,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
    position: 'relative',
  },
  candidate1Card: {
    borderTopWidth: 5,
    borderTopColor: '#00b894',
  },
  candidate2Card: {
    borderTopWidth: 5,
    borderTopColor: '#0984e3',
  },
  candidateNumberBadge: {
    position: 'absolute',
    top: -10,
    right: 20,
    backgroundColor: '#ffd700',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    zIndex: 10,
  },
  candidateNumberText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  
  // Image Styles
  imageContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  imageFrame: {
    padding: 5,
    backgroundColor: '#ffffff',
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  candidateImage: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 5,
    borderColor: '#6c5ce7',
  },
  voteCountBadge: {
    position: 'absolute',
    bottom: 0,
    right: width / 2 - 100,
    backgroundColor: '#ff6b6b',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  voteCountIcon: {
    fontSize: 16,
    marginRight: 5,
  },
  voteCountText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  
  // Candidate Info
  candidateInfo: {
    alignItems: 'center',
    marginBottom: 15,
  },
  candidateName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 10,
    textAlign: 'center',
  },
  visiContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 15,
    maxWidth: '100%',
  },
  visiIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  candidateVisi: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#636e72',
    flex: 1,
    textAlign: 'center',
  },
  
  // Vote Buttons
  voteButton: {
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  voteButton1: {
    backgroundColor: '#00b894',
  },
  voteButton2: {
    backgroundColor: '#0984e3',
  },
  voteButtonDisabled: {
    backgroundColor: '#b2bec3',
    opacity: 0.6,
  },
  voteButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1,
  },
  
  // VS Divider
  vsDivider: {
    alignItems: 'center',
    marginVertical: 10,
  },
  vsCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ffd700',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  vsText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  
  // Bottom Section
  bottomSection: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  
  // Status Card
  statusCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#ffeaa7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  statusCardVoted: {
    borderColor: '#55efc4',
    backgroundColor: '#f0fff4',
  },
  statusIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 5,
  },
  statusSubtitle: {
    fontSize: 14,
    color: '#636e72',
    textAlign: 'center',
  },
  
  // Total Votes Card
  totalVotesCard: {
    backgroundColor: '#1a1a2e',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  totalVotesNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffd700',
    textShadowColor: 'rgba(255, 215, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 5,
  },
  totalVotesLabel: {
    fontSize: 14,
    color: '#ffffff',
    letterSpacing: 2,
    marginTop: 5,
  },
  
  // Vote Bar
  voteBarContainer: {
    width: '100%',
    marginTop: 15,
  },
  voteBar: {
    flexDirection: 'row',
    height: 30,
    backgroundColor: '#2d3436',
    borderRadius: 15,
    overflow: 'hidden',
  },
  voteBarFill1: {
    backgroundColor: '#00b894',
    justifyContent: 'center',
    alignItems: 'center',
  },
  voteBarFill2: {
    backgroundColor: '#0984e3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  voteBarLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  voteBarLabel1: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00b894',
  },
  voteBarLabel2: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0984e3',
  },
  
  // Reset Button
  resetButton: {
    backgroundColor: '#ff6b6b',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  resetButtonIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1,
  },
  
  // Footer
  footer: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#636e72',
  },
});
