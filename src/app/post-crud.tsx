
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function PostCrudScreen() {
  const API_URL = 'https://jsonplaceholder.typicode.com/posts/1';

  const [post, setPost] = useState<Post | null>(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [confirmVisible, setConfirmVisible] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState<
    'success' | 'error' | ''
  >('');

  // Mengambil data awal dari API
  const fetchPost = async () => {
    setLoading(true);
    setStatus('');
    setStatusType('');

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Gagal mengambil data postingan.');
      }

      const result: Post = await response.json();

      setPost(result);
      setTitle(result.title);
      setBody(result.body);
      setDeleted(false);
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat mengambil data.'
      );
      setStatusType('error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, []);

  // Mengubah data menggunakan HTTP PUT
  const handleUpdate = async () => {
    setStatus('');
    setStatusType('');

    if (!title.trim() || !body.trim()) {
      setStatus('Judul dan isi postingan wajib diisi.');
      setStatusType('error');
      return;
    }

    if (!post || deleted) return;

    setSaving(true);

    try {
      const response = await fetch(API_URL, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: post.id,
          userId: post.userId,
          title: title.trim(),
          body: body.trim(),
        }),
      });
      if (!response.ok) {
        throw new Error('Gagal memperbarui postingan.');
      }

      const result: Post = await response.json();

      setPost(result);
      setTitle(result.title);
      setBody(result.body);

      setStatus(
        `Postingan berhasil diperbarui. ID: ${result.id}`
      );
      setStatusType('success');
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat memperbarui data.'
      );
      setStatusType('error');
    } finally {
      setSaving(false);
    }
  };

  // Menghapus data menggunakan HTTP DELETE
  const handleDelete = async () => {
    setConfirmVisible(false);
    setStatus('');
    setStatusType('');
    setDeleting(true);

    try {
      const response = await fetch(API_URL, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Gagal menghapus postingan.');
      }

      setDeleted(true);
      setPost(null);
      setTitle('');
      setBody('');

      setStatus('Postingan berhasil dihapus dari simulasi API.');
      setStatusType('success');
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat menghapus data.'
      );
      setStatusType('error');
    } finally {
      setDeleting(false);
    }
  };

  const handleReset = () => {
    if (post) {
      setTitle(post.title);
      setBody(post.body);
    }

    setStatus('');
    setStatusType('');
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>PM</Text>
            </View>

            <View>
              <Text style={styles.brand}>POSTIFY MANAGER</Text>
              <Text style={styles.brandSub}>
                CONTENT MANAGEMENT SYSTEM
              </Text>
            </View>

            <View style={styles.apiBadge}>
              <View style={styles.onlineDot} />
              <Text style={styles.apiText}>API CONNECTED</Text>
            </View>
          </View>

          <View style={styles.headerMain}>
            <Text style={styles.eyebrow}>DATA MANAGEMENT / 001</Text>
            <Text style={styles.headerTitle}>
              Manage Your{'\n'}
              <Text style={styles.blueText}>Content.</Text>
            </Text>
            <Text style={styles.headerDescription}>
              Kelola postingan dengan mudah melalui
              REST API menggunakan metode PUT dan DELETE.
            </Text>
          </View>

          <View style={styles.headerBottom}>
            <Text style={styles.headerMeta}>REST API · JSON</Text>
            <Text style={styles.headerMeta}>POST ID: 1</Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* SECTION TITLE */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>
                POST MANAGEMENT
              </Text>
              <Text style={styles.sectionTitle}>
                Edit Post
              </Text>
            </View>

            <View style={styles.idBadge}>
              <Text style={styles.idBadgeText}>ID #1</Text>
            </View>
          </View>

          {/* LOADING */}
          {loading ? (
            <View style={styles.stateCard}>
              <ActivityIndicator size="large" color="#3978E8" />
              <Text style={styles.stateTitle}>
                Mengambil Data...
              </Text>
              <Text style={styles.stateDescription}>
                Menghubungkan ke JSONPlaceholder API.
              </Text>
            </View>
          ) : deleted ? (
            /* DELETED STATE */
            <View style={styles.stateCard}>
              <View style={styles.deletedIcon}>
                <Text style={styles.deletedIconText}>✓</Text>
              </View>

              <Text style={styles.stateTitle}>
                Data Telah Dihapus
              </Text>

              <Text style={styles.stateDescription}>
                Permintaan DELETE berhasil diproses oleh API.
              </Text>

              <Pressable
                style={styles.reloadButton}
                onPress={fetchPost}
              >
                <Text style={styles.reloadButtonText}>
                  Muat Ulang Data
                </Text>
              </Pressable>
            </View>
          ) : post ? (
            /* EDIT FORM */
            <View style={styles.formCard}>
              <View style={styles.formTop}>
                <View>
                  <Text style={styles.formLabel}>
                    CONTENT EDITOR
                  </Text>
                  <Text style={styles.formHeading}>
                    Post Information
                  </Text>
                </View>

                <View style={styles.activeBadge}>
                  <Text style={styles.activeText}>ACTIVE</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <Text style={styles.inputLabel}>
                POST TITLE
              </Text>

              <TextInput
                style={styles.titleInput}
                value={title}
                onChangeText={setTitle}
                placeholder="Masukkan judul..."
                placeholderTextColor="#8490A3"
                maxLength={150}
              />

              <View style={styles.labelWithCount}>
                <Text style={styles.inputLabel}>
                  POST CONTENT
                </Text>
                <Text style={styles.counter}>
                  {body.length} characters
                </Text>
              </View>

              <TextInput
                style={styles.bodyInput}
                value={body}
                onChangeText={setBody}
                placeholder="Masukkan isi postingan..."
                placeholderTextColor="#8490A3"
                multiline
                textAlignVertical="top"
              />

              {/* UPDATE BUTTON */}
              <Pressable
                style={[
                  styles.updateButton,
                  saving && styles.disabledButton,
                ]}
                onPress={handleUpdate}
                disabled={saving || deleting}
              >
                {saving ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <Text style={styles.updateIcon}>↻</Text>
                    <Text style={styles.updateButtonText}>
                      Save Changes · PUT
                    </Text>
                  </>
                )}
              </Pressable>

              <Pressable
                style={styles.resetButton}
                onPress={handleReset}
                disabled={saving || deleting}
              >
                <Text style={styles.resetText}>
                  Reset Changes
                </Text>
              </Pressable>

              <View style={styles.divider} />

              {/* DELETE AREA */}
              <View style={styles.deleteHeader}>
                <View>
                  <Text style={styles.deleteTitle}>
                    Danger Zone
                  </Text>
                  <Text style={styles.deleteDescription}>
                    Hapus postingan dari endpoint API.
                  </Text>
                </View>

                <View style={styles.deleteIcon}>
                  <Text style={styles.deleteIconText}>!</Text>
                </View>
              </View>

              <Pressable
                style={[
                  styles.deleteButton,
                  deleting && styles.disabledButton,
                ]}
                onPress={() => setConfirmVisible(true)}
                disabled={saving || deleting}
              >
                {deleting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.deleteButtonText}>
                    Delete Post · DELETE
                  </Text>
                )}
              </Pressable>
            </View>
          ) : (
            <View style={styles.stateCard}>
              <Text style={styles.stateTitle}>
                Data Tidak Tersedia
              </Text>
              <Text style={styles.stateDescription}>
                Tidak dapat mengambil data dari server.
              </Text>

              <Pressable
                style={styles.reloadButton}
                onPress={fetchPost}
              >
                <Text style={styles.reloadButtonText}>
                  Coba Lagi
                </Text>
              </Pressable>
            </View>
          )}

          {/* OPERATION STATUS */}
          {status !== '' && (
            <View
              style={[
                styles.statusCard,
                statusType === 'success'
                  ? styles.statusSuccess
                  : styles.statusError,
              ]}
            >
              <View style={styles.statusIcon}>
                <Text
                  style={[
                    styles.statusIconText,
                    statusType === 'success'
                      ? styles.successText
                      : styles.errorText,
                  ]}
                >
                  {statusType === 'success' ? '✓' : '!'}
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.statusHeading}>
                  {statusType === 'success'
                    ? 'Operation Successful'
                    : 'Operation Failed'}
                </Text>
                <Text style={styles.statusMessage}>
                  {status}
                </Text>
              </View>
            </View>
          )}

          {/* API INFORMATION */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>
              API REQUEST INFORMATION
            </Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Endpoint</Text>
              <Text style={styles.infoValue}>
                /posts/1
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Update Method</Text>
              <Text style={styles.methodPut}>PUT</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Delete Method</Text>
              <Text style={styles.methodDelete}>DELETE</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Data Format</Text>
              <Text style={styles.infoValue}>JSON</Text>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerBrand}>
              POSTIFY MANAGER
            </Text>
            <Text style={styles.footerText}>
              Powered by JSONPlaceholder REST API
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* DELETE CONFIRMATION MODAL */}
      <Modal
        visible={confirmVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIcon}>
              <Text style={styles.modalIconText}>!</Text>
            </View>

            <Text style={styles.modalTitle}>
              Delete Post?
            </Text>

            <Text style={styles.modalDescription}>
              Apakah Tuan yakin ingin menghapus postingan ini?
              Tindakan ini akan mengirim permintaan DELETE
              ke server.
            </Text>

            <View style={styles.modalButtons}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setConfirmVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={styles.confirmDeleteButton}
                onPress={handleDelete}
              >
                <Text style={styles.confirmDeleteText}>
                  Yes, Delete
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#090909',
    paddingHorizontal: 23,
    paddingTop: 55,
    paddingBottom: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#393126',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#D6B15E',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  logoText: {
    color: '#111111',
    fontWeight: '900',
    fontSize: 15,
  },
  brand: {
    color: '#F5F0E6',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.1,
  },
  brandSub: {
    color: '#9A927F',
    fontSize: 8,
    letterSpacing: 1,
    marginTop: 3,
  },
  apiBadge: {
    marginLeft: 'auto',
    backgroundColor: '#1C291D',
    borderWidth: 1,
    borderColor: '#3B563B',
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#8DCB80',
    marginRight: 6,
  },
  apiText: {
    color: '#A9D79D',
    fontSize: 8,
    fontWeight: '800',
  },
  headerMain: {
    marginTop: 42,
  },
  eyebrow: {
    color: '#D6B15E',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 12,
  },
  headerTitle: {
    color: '#F5F0E6',
    fontSize: 39,
    fontWeight: '900',
    lineHeight: 46,
    letterSpacing: -1,
  },
  blueText: {
    color: '#D6B15E',
  },
  headerDescription: {
    color: '#A69B84',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 13,
    maxWidth: 290,
  },
  headerBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#393126',
    marginTop: 30,
    paddingTop: 15,
  },
  headerMeta: {
    color: '#8C826F',
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: '700',
  },
  content: {
    padding: 19,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 17,
  },
  sectionEyebrow: {
    color: '#D6B15E',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 5,
  },
  sectionTitle: {
    color: '#F5F0E6',
    fontSize: 23,
    fontWeight: '900',
  },
  idBadge: {
    backgroundColor: '#302719',
    borderWidth: 1,
    borderColor: '#59492C',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  idBadgeText: {
    color: '#D6B15E',
    fontSize: 10,
    fontWeight: '900',
  },
  formCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 17,
    padding: 18,
    borderWidth: 1,
    borderColor: '#393126',
  },
  formTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  formLabel: {
    color: '#D6B15E',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.4,
  },
  formHeading: {
    color: '#F5F0E6',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 5,
  },
  activeBadge: {
    backgroundColor: '#1C291D',
    borderWidth: 1,
    borderColor: '#3B563B',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  activeText: {
    color: '#A9D79D',
    fontSize: 9,
    fontWeight: '900',
  },
  divider: {
    height: 1,
    backgroundColor: '#393126',
    marginVertical: 19,
  },
  inputLabel: {
    color: '#D6B15E',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    marginBottom: 9,
  },
  titleInput: {
    backgroundColor: '#101010',
    borderWidth: 1,
    borderColor: '#51442A',
    borderRadius: 9,
    paddingHorizontal: 13,
    paddingVertical: 13,
    fontSize: 13,
    color: '#F5F0E6',
    marginBottom: 19,
  },
  labelWithCount: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  counter: {
    color: '#8C826F',
    fontSize: 9,
    marginBottom: 9,
  },
  bodyInput: {
    minHeight: 145,
    backgroundColor: '#101010',
    borderWidth: 1,
    borderColor: '#51442A',
    borderRadius: 9,
    padding: 13,
    fontSize: 13,
    lineHeight: 21,
    color: '#F5F0E6',
  },
  updateButton: {
    backgroundColor: '#D6B15E',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 22,
  },
  disabledButton: {
    opacity: 0.6,
  },
  updateIcon: {
    color: '#111111',
    fontSize: 17,
    fontWeight: '900',
    marginRight: 9,
  },
  updateButtonText: {
    color: '#111111',
    fontSize: 12,
    fontWeight: '900',
  },
  resetButton: {
    alignItems: 'center',
    paddingVertical: 13,
  },
  resetText: {
    color: '#B8AC95',
    fontSize: 11,
    fontWeight: '700',
  },
  deleteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  deleteTitle: {
    color: '#FF8585',
    fontSize: 13,
    fontWeight: '900',
  },
  deleteDescription: {
    color: '#A69B84',
    fontSize: 10,
    marginTop: 5,
  },
  deleteIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: '#351D1D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteIconText: {
    color: '#FF9292',
    fontWeight: '900',
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: '#8E3038',
    borderRadius: 9,
    paddingVertical: 14,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 11,
    marginTop: 17,
    borderWidth: 1,
  },
  statusSuccess: {
    backgroundColor: '#1C291D',
    borderColor: '#3B563B',
  },
  statusError: {
    backgroundColor: '#351D1D',
    borderColor: '#733B3B',
  },
  statusIcon: {
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: '#252525',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  statusIconText: {
    fontSize: 15,
    fontWeight: '900',
  },
  successText: {
    color: '#A9D79D',
  },
  errorText: {
    color: '#FF9292',
  },
  statusHeading: {
    color: '#F5F0E6',
    fontSize: 11,
    fontWeight: '900',
    marginBottom: 4,
  },
  statusMessage: {
    color: '#B8AC95',
    fontSize: 10,
    lineHeight: 16,
  },
  infoCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 13,
    padding: 17,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#393126',
  },
  infoTitle: {
    color: '#D6B15E',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: '#393126',
  },
  infoLabel: {
    color: '#A69B84',
    fontSize: 10,
  },
  infoValue: {
    color: '#F5F0E6',
    fontSize: 10,
    fontWeight: '800',
  },
  methodPut: {
    color: '#D6B15E',
    fontSize: 10,
    fontWeight: '900',
  },
  methodDelete: {
    color: '#FF9292',
    fontSize: 10,
    fontWeight: '900',
  },
  stateCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#393126',
  },
  stateTitle: {
    color: '#F5F0E6',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 15,
  },
  stateDescription: {
    color: '#A69B84',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 7,
  },
  deletedIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1C291D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deletedIconText: {
    color: '#A9D79D',
    fontSize: 25,
    fontWeight: '900',
  },
  reloadButton: {
    backgroundColor: '#D6B15E',
    borderRadius: 9,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 20,
  },
  reloadButtonText: {
    color: '#111111',
    fontSize: 11,
    fontWeight: '900',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  footerBrand: {
    color: '#D6B15E',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
  },
  footerText: {
    color: '#8C826F',
    fontSize: 9,
    marginTop: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.82)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#51442A',
    borderRadius: 18,
    padding: 23,
    alignItems: 'center',
  },
  modalIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#351D1D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalIconText: {
    color: '#FF9292',
    fontSize: 25,
    fontWeight: '900',
  },
  modalTitle: {
    color: '#F5F0E6',
    fontSize: 19,
    fontWeight: '900',
    marginTop: 16,
  },
  modalDescription: {
    color: '#B8AC95',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 9,
  },
  modalButtons: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginTop: 23,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#302B22',
    paddingVertical: 13,
    borderRadius: 9,
    alignItems: 'center',
  },
  cancelText: {
    color: '#F5F0E6',
    fontSize: 11,
    fontWeight: '800',
  },
  confirmDeleteButton: {
    flex: 1,
    backgroundColor: '#8E3038',
    paddingVertical: 13,
    borderRadius: 9,
    alignItems: 'center',
  },
  confirmDeleteText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },
});

