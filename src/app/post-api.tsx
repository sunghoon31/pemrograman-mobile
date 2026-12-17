
import { useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

type PostResponse = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function PostApiScreen() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);

  const [responseData, setResponseData] =
    useState<PostResponse | null>(null);

  const [error, setError] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async () => {
    setValidationError('');
    setError('');
    setResponseData(null);

    // Validasi input
    if (!title.trim() || !body.trim()) {
      setValidationError(
        'Judul dan isi postingan wajib diisi.'
      );
      return;
    }

    setLoading(true);

    try {
      // Mengirim data menggunakan HTTP POST
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title: title.trim(),
            body: body.trim(),
            userId: 1,
          }),
        }
      );

      const result: PostResponse = await response.json();

      if (!response.ok) {
        throw new Error('Gagal mengirim data ke server.');
      }

      // Menyimpan response server
      setResponseData(result);

      // Mengosongkan formulir setelah berhasil
      setTitle('');
      setBody('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat mengirim data.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setTitle('');
    setBody('');
    setError('');
    setValidationError('');
    setResponseData(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.topBar}>
            <View style={styles.logoBox}>
              <Text style={styles.logoText}>P.</Text>
            </View>

            <View>
              <Text style={styles.brand}>POSTIFY</Text>
              <Text style={styles.brandSub}>CONTENT MANAGEMENT</Text>
            </View>

            <View style={styles.apiBadge}>
              <View style={styles.onlineDot} />
              <Text style={styles.apiBadgeText}>API ONLINE</Text>
            </View>
          </View>

          <View style={styles.headerContent}>
            <Text style={styles.eyebrow}>CREATE NEW CONTENT</Text>
            <Text style={styles.headerTitle}>
              Create Your{'\n'}
              <Text style={styles.goldText}>Story.</Text>
            </Text>
            <Text style={styles.headerDescription}>
              Buat postingan baru dan kirimkan data
              langsung ke server melalui REST API.
            </Text>
          </View>

          <View style={styles.headerFooter}>
            <Text style={styles.headerFooterText}>
              REST API / JSON / HTTP POST
            </Text>
            <Text style={styles.headerFooterText}>01 — 01</Text>
          </View>
        </View>

        {/* FORM */}
        <View style={styles.content}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionLabel}>CONTENT EDITOR</Text>
              <Text style={styles.sectionTitle}>New Post</Text>
            </View>

            <View style={styles.stepBadge}>
              <Text style={styles.stepText}>01 / FORM</Text>
            </View>
          </View>

          <View style={styles.formCard}>
            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.inputLabel}>POST TITLE</Text>
                <Text style={styles.required}>REQUIRED *</Text>
              </View>

              <TextInput
                style={styles.titleInput}
                placeholder="Masukkan judul postingan..."
                placeholderTextColor="#77736B"
                value={title}
                onChangeText={setTitle}
                maxLength={100}
              />

              <Text style={styles.helperText}>
                Buat judul yang singkat dan menarik.
              </Text>
            </View>

            <View style={styles.inputDivider} />

            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.inputLabel}>POST CONTENT</Text>
                <Text style={styles.required}>REQUIRED *</Text>
              </View>

              <TextInput
                style={styles.bodyInput}
                placeholder="Tuliskan isi postingan di sini..."
                placeholderTextColor="#77736B"
                value={body}
                onChangeText={setBody}
                multiline
                textAlignVertical="top"
                maxLength={2000}
              />

              <Text style={styles.helperText}>
                {body.length}/2000 karakter
              </Text>
            </View>

            {/* VALIDATION MESSAGE */}
            {validationError ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorIcon}>!</Text>
                <Text style={styles.errorText}>
                  {validationError}
                </Text>
              </View>
            ) : null}

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorIcon}>!</Text>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* BUTTONS */}
            <Pressable
              style={[
                styles.submitButton,
                loading && styles.disabledButton,
              ]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#111111" />
              ) : (
                <>
                  <Text style={styles.submitText}>
                    Publish Post
                  </Text>
                  <Text style={styles.submitArrow}>↗</Text>
                </>
              )}
            </Pressable>

            <Pressable
              style={styles.resetButton}
              onPress={handleReset}
              disabled={loading}
            >
              <Text style={styles.resetText}>
                Clear Form
              </Text>
            </Pressable>
          </View>

          {/* API RESPONSE */}
          {responseData && (
            <View style={styles.responseSection}>
              <View style={styles.responseHeading}>
                <View>
                  <Text style={styles.sectionLabel}>
                    SERVER RESPONSE
                  </Text>
                  <Text style={styles.sectionTitle}>
                    Submission Result
                  </Text>
                </View>

                <View style={styles.successBadge}>
                  <View style={styles.successDot} />
                  <Text style={styles.successText}>
                    SUCCESS
                  </Text>
                </View>
              </View>

              <View style={styles.responseCard}>
                <View style={styles.responseTop}>
                  <Text style={styles.responseTopLabel}>
                    HTTP STATUS
                  </Text>
                  <Text style={styles.statusCode}>201 CREATED</Text>
                </View>

                <View style={styles.responseId}>
                  <Text style={styles.idLabel}>POST ID</Text>
                  <Text style={styles.idValue}>
                    #{responseData.id}
                  </Text>
                </View>

                <View style={styles.responseDivider} />

                <Text style={styles.responseLabel}>
                  TITLE
                </Text>
                <Text style={styles.responseValue}>
                  {responseData.title}
                </Text>

                <Text style={styles.responseLabel}>
                  CONTENT
                </Text>
                <Text style={styles.responseBody}>
                  {responseData.body}
                </Text>

                <Text style={styles.responseLabel}>
                  USER ID
                </Text>
                <Text style={styles.responseValue}>
                  {responseData.userId}
                </Text>

                <View style={styles.responseDivider} />

                <Text style={styles.jsonLabel}>
                  JSON RESPONSE
                </Text>
                <View style={styles.jsonBox}>
                  <Text style={styles.jsonText}>
                    {JSON.stringify(responseData, null, 2)}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* FOOTER */}
          <View style={styles.footer}>
            <Text style={styles.footerBrand}>POSTIFY.</Text>
            <Text style={styles.footerText}>
              Powered by JSONPlaceholder REST API
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111111',
  },
  header: {
    backgroundColor: '#0A0A0A',
    paddingHorizontal: 24,
    paddingTop: 58,
    paddingBottom: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#29251D',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#D6B15E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 11,
  },
  logoText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#111111',
  },
  brand: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
    color: '#F5F0E6',
  },
  brandSub: {
    fontSize: 8,
    letterSpacing: 1.5,
    color: '#9A927F',
    marginTop: 3,
  },
  apiBadge: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C211A',
    borderWidth: 1,
    borderColor: '#343D2C',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#9BCB77',
    marginRight: 6,
  },
  apiBadgeText: {
    color: '#B8D69B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  headerContent: {
    marginTop: 46,
  },
  eyebrow: {
    color: '#D6B15E',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2.5,
    marginBottom: 12,
  },
  headerTitle: {
    color: '#F5F0E6',
    fontSize: 43,
    lineHeight: 49,
    fontWeight: '900',
    letterSpacing: -1.5,
  },
  goldText: {
    color: '#D6B15E',
  },
  headerDescription: {
    color: '#99938A',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 14,
    maxWidth: 290,
  },
  headerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 35,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#29251D',
  },
  headerFooterText: {
    color: '#8C826F',
    fontSize: 9,
    letterSpacing: 1.2,
    fontWeight: '700',
  },
  content: {
    padding: 20,
  },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  sectionLabel: {
    color: '#C5A65B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 6,
  },
  sectionTitle: {
    color: '#F5F0E6',
    fontSize: 23,
    fontWeight: '800',
  },
  stepBadge: {
    borderWidth: 1,
    borderColor: '#51442A',
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  stepText: {
    color: '#D6B15E',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  formCard: {
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#302B22',
    borderRadius: 18,
    padding: 19,
  },
  inputGroup: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  inputLabel: {
    color: '#E7DDC7',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  required: {
    color: '#B59A5A',
    fontSize: 9,
    fontWeight: '700',
  },
  titleInput: {
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#3A3428',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    color: '#F5F0E6',
    fontSize: 14,
  },
  bodyInput: {
    minHeight: 145,
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#3A3428',
    borderRadius: 10,
    padding: 14,
    color: '#F5F0E6',
    fontSize: 14,
    lineHeight: 22,
  },
  helperText: {
    color: '#77736B',
    fontSize: 10,
    marginTop: 8,
    textAlign: 'right',
  },
  inputDivider: {
    height: 1,
    backgroundColor: '#302B22',
    marginBottom: 18,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#321D1D',
    borderWidth: 1,
    borderColor: '#6B3737',
    padding: 12,
    borderRadius: 9,
    marginBottom: 14,
  },
  errorIcon: {
    color: '#FF9292',
    fontSize: 16,
    fontWeight: '900',
    marginRight: 9,
  },
  errorText: {
    color: '#FFB2B2',
    fontSize: 11,
    flex: 1,
  },
  submitButton: {
    backgroundColor: '#D6B15E',
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
  },
  disabledButton: {
    opacity: 0.6,
  },
  submitText: {
    color: '#111111',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  submitArrow: {
    color: '#111111',
    fontSize: 20,
    fontWeight: '900',
  },
  resetButton: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  resetText: {
    color: '#AAA08E',
    fontSize: 11,
    fontWeight: '700',
  },
  responseSection: {
    marginTop: 32,
  },
  responseHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  successBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C291D',
    borderWidth: 1,
    borderColor: '#3B563B',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },
  successDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#8DCB80',
    marginRight: 6,
  },
  successText: {
    color: '#A9D79D',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  responseCard: {
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#4B402A',
    borderRadius: 16,
    padding: 18,
  },
  responseTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  responseTopLabel: {
    color: '#9D9587',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  statusCode: {
    color: '#A9D79D',
    fontSize: 10,
    fontWeight: '900',
  },
  responseId: {
    marginTop: 20,
    marginBottom: 18,
  },
  idLabel: {
    color: '#9D9587',
    fontSize: 9,
    letterSpacing: 1.3,
  },
  idValue: {
    color: '#D6B15E',
    fontSize: 35,
    fontWeight: '900',
    marginTop: 4,
  },
  responseDivider: {
    height: 1,
    backgroundColor: '#383126',
    marginVertical: 16,
  },
  responseLabel: {
    color: '#C5A65B',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 7,
    marginTop: 8,
  },
  responseValue: {
    color: '#F5F0E6',
    fontSize: 13,
    lineHeight: 20,
  },
  responseBody: {
    color: '#C0B9AD',
    fontSize: 12,
    lineHeight: 21,
  },
  jsonLabel: {
    color: '#C5A65B',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  jsonBox: {
    backgroundColor: '#0D0D0D',
    borderWidth: 1,
    borderColor: '#393126',
    borderRadius: 9,
    padding: 13,
  },
  jsonText: {
    color: '#CDBB91',
    fontSize: 10,
    lineHeight: 17,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 35,
  },
  footerBrand: {
    color: '#D6B15E',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 3,
  },
  footerText: {
    color: '#77736B',
    fontSize: 9,
    marginTop: 7,
  },
});
