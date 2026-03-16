import {
    Dimensions, StyleSheet

} from 'react-native';
const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    headerBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    backButton: { padding: 4 },
    summaryContainer: { flexDirection: 'row', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0', alignItems: 'center' },
    bigRating: { alignItems: 'center', justifyContent: 'center', width: 100, marginRight: 16 },
    bigScore: { fontSize: 48, fontWeight: 'bold', color: '#333' },
    totalReviews: { fontSize: 12, color: '#666', marginTop: 4 },
    barsColumn: { flex: 1 },
    ratingBarRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    sStarCol: { flexDirection: 'row', width: 30, alignItems: 'center' },
    sStarText: { fontSize: 12, color: '#666', marginRight: 2 },
    progressBarContainer: { flex: 1, height: 6, backgroundColor: '#eee', borderRadius: 3, marginHorizontal: 8, overflow: 'hidden' },
    progressBarFill: { height: '100%', backgroundColor: '#FBC02D' },
    countText: { fontSize: 12, color: '#666', width: 20, textAlign: 'right' },
    filterContainer: { paddingHorizontal: 16, paddingVertical: 12 },
    filterChip: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#f0f0f0', borderRadius: 20, marginRight: 8 },
    activeChip: { backgroundColor: '#3B9AFF' },
    filterText: { fontSize: 13, color: '#666' },
    activeFilterText: { color: '#fff', fontWeight: '600' },
    reviewsList: { paddingBottom: 80 },
    reviewItem: { padding: 16 },
    reviewHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
    avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
    avatarSmall: { width: 32, height: 32, borderRadius: 16, marginRight: 10 },
    userInfo: { flex: 1 },
    userName: { fontSize: 14, fontWeight: 'bold', color: '#333' },
    ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
    dateText: { fontSize: 11, color: '#999', marginLeft: 8 },
    commentContent: { fontSize: 14, color: '#333', lineHeight: 20, marginBottom: 10 },
    reviewImages: { flexDirection: 'row', marginBottom: 10 },
    reviewImage: { width: 100, height: 80, borderRadius: 4, marginRight: 8, resizeMode: 'cover' },
    actionRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },

    btnAction: {
        flexDirection: 'row',
        backgroundColor: '#f5f5f5',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
        alignItems: 'center',
        marginRight: 10,
        minWidth: 50,
        justifyContent: 'center'
    },
    btnActionActive: {
        backgroundColor: '#3B9AFF'
    },
    btnActionSecondary: {
        flexDirection: 'row',
        backgroundColor: '#f5f5f5',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
        alignItems: 'center',
    },
    btnActionText: { color: '#666', fontSize: 12, marginLeft: 4, fontWeight: 'bold' },
    btnActionTextSecondary: { color: '#666', fontSize: 12, marginLeft: 4, fontWeight: 'bold' },

    repliesList: {
        marginTop: 10,
        borderLeftWidth: 2,
        borderLeftColor: '#eee',
        paddingLeft: 10
    },
    replyContainer: {
        backgroundColor: '#fff',
        padding: 10,
        marginBottom: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#eee'
    },
    ownerBadge: {
        backgroundColor: '#3B9AFF',
        paddingHorizontal: 4,
        paddingVertical: 2,
        borderRadius: 4,
        marginLeft: 6
    },
    ownerText: { color: '#fff', fontSize: 8, fontWeight: 'bold' },

    divider: { height: 1, backgroundColor: '#eee', marginHorizontal: 16 },
    fab: { position: 'absolute', bottom: 30, right: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: '#3B9AFF', alignItems: 'center', justifyContent: 'center', elevation: 6, shadowColor: "#000", shadowOpacity: 0.3, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
    modalOverlay: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
    modalContent: { backgroundColor: '#fff', borderRadius: 12, padding: 20, alignItems: 'center' },
    modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
    miniUser: { flexDirection: 'row', alignSelf: 'flex-start', marginBottom: 16, alignItems: 'center' },
    miniAvatar: { width: 36, height: 36, borderRadius: 18, marginRight: 10 },
    miniName: { fontWeight: 'bold', fontSize: 14 },
    miniNote: { fontSize: 10, color: '#666' },
    starInputRow: { flexDirection: 'row', marginBottom: 20 },
    inputContainer: { width: '100%', backgroundColor: '#f5f5f5', borderRadius: 8, padding: 12, marginBottom: 20 },
    textInput: { minHeight: 80, textAlignVertical: 'top' },
    addImageAction: { width: '100%', marginBottom: 20, alignItems: 'center' },
    addImageTitle: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
    addImageBox: { width: '100%', height: 80, backgroundColor: '#FAFAFA', borderWidth: 1, borderColor: '#DDD', borderStyle: 'dashed', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
    modalActions: { flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
    cancelBtn: { paddingVertical: 12, paddingHorizontal: 20, backgroundColor: '#eee', borderRadius: 8, flex: 0.45, alignItems: 'center' },
    cancelText: { fontWeight: 'bold', color: '#333' },
    submitBtn: { paddingVertical: 12, paddingHorizontal: 20, backgroundColor: '#3B9AFF', borderRadius: 8, flex: 0.45, alignItems: 'center' },
    submitText: { fontWeight: 'bold', color: '#fff' },

    // Swipe Actions
    swipeActionBtn: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    swipeActionText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 12,
        marginTop: 4
    }
});
