import {
    Dimensions, StyleSheet, Platform

} from 'react-native';
const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    headerBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#3B9AFF',
    },
    backButton: {
        padding: 4,
    },
    carouselContainer: {
        height: 220,
        position: 'relative',
    },
    courtImage: {
        width: width,
        height: 220,
        resizeMode: 'cover',
    },
    paginationDots: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 10,
        alignSelf: 'center',
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginHorizontal: 3,
    },
    activeDot: {
        backgroundColor: 'white',
    },
    inactiveDot: {
        backgroundColor: 'rgba(255,255,255,0.5)',
    },
    imageOverlayTop: {
        position: 'absolute',
        top: 10,
        right: 10,
        flexDirection: 'row',
    },
    iconCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
    },
    bookOverlayButton: {
        backgroundColor: '#3B9AFF',
        borderRadius: 4,
        paddingVertical: 6,
        paddingHorizontal: 12,
        marginLeft: 10,
    },
    bookOverlayText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 12,
    },
    imageOverlayNav: {
        position: 'absolute',
        width: '100%',
        top: '50%',
        marginTop: -15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        pointerEvents: 'none' // For display mainly, logic separate
    },
    navCircle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: 'rgba(59, 154, 255, 0.8)',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'auto',
    },
    infoContainer: {
        padding: 16,
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: 8,
        alignItems: 'flex-start',
    },
    infoText: {
        marginLeft: 8,
        fontSize: 13,
        color: '#333',
        flex: 1,
        lineHeight: 18,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 4,
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FFD700',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        marginRight: 8,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 4,
        color: '#333',
    },
    reviewText: {
        fontSize: 12,
        color: '#333',
        fontWeight: 'bold',
    },
    linkRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 8,
    },
    websiteText: {
        fontSize: 12,
        color: '#3B9AFF',
    },
    linkAction: {
        fontSize: 12,
        color: '#3B9AFF',
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#3B9AFF',
        marginVertical: 10,
    },
    descriptionText: {
        fontSize: 13,
        color: '#444',
        lineHeight: 20,
    },
    readMore: {
        color: '#3B9AFF',
        fontWeight: 'bold',
    },
    sectionContainer: {
        marginTop: 10,
        paddingHorizontal: 16,
    },
    sectionHeaderBlue: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#3B9AFF',
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    blueTable: {
        borderWidth: 1,
        borderColor: '#3B9AFF',
        borderRadius: 4,
        overflow: 'hidden',
    },
    blueTableHeader: {
        backgroundColor: '#82C2FF',
        padding: 8,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#3B9AFF',
    },
    blueHeaderTitle: {
        fontWeight: 'bold',
        color: '#333',
    },
    blueTableRow: {
        flexDirection: 'row',
        backgroundColor: '#D6EAF8',
    },
    blueCell: {
        padding: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    blueCellHeader: {
        fontWeight: 'bold',
        color: '#333',
    },
    blueCellContent: {
        padding: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cellContentText: {
        fontSize: 13,
        color: '#333',
    },
    complexTable: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        overflow: 'hidden',
        marginTop: 8,
        backgroundColor: '#fff',
    },
    complexHeader: {
        flexDirection: 'row',
        backgroundColor: '#F0F8FF', // Light AliceBlue
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    complexHeaderText: {
        paddingVertical: 10,
        paddingHorizontal: 4,
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 13,
        color: '#2C3E50',
        borderRightWidth: 1,
        borderRightColor: '#E0E0E0',
    },
    complexRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    complexCellContainer: {
        paddingVertical: 10,
        paddingHorizontal: 4,
        justifyContent: 'center',
        alignItems: 'center',
        borderRightWidth: 1,
        borderRightColor: '#E0E0E0',
    },
    complexCellText: {
        textAlign: 'center',
        fontSize: 13,
        color: '#34495E',
    },
    innerRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
        alignItems: 'center',
    },
    seeReviewsBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        marginVertical: 4,
    },
    seeReviewsText: {
        fontSize: 14,
        color: '#3B9AFF',
        fontWeight: 'bold',
        marginRight: 6,
        textDecorationLine: 'underline',
    },
    footerContainer: {
        padding: 16,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        // Shadow
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: -2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 10,
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: Platform.OS === 'ios' ? 24 : 16 // Handle safe area properly
    },
    footerPriceInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    footerPriceLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 2
    },
    footerPriceValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#3B9AFF',
    },
    perHour: {
        fontSize: 12,
        color: '#999',
        fontWeight: 'normal'
    },
    bookNowButton: {
        backgroundColor: '#3B9AFF', // Unified blue theme
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#3B9AFF",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 4
    },
    bookNowText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 15,
    },
    // Map Styles
    mapPreview: {
        height: 140,
        borderRadius: 12,
        overflow: 'hidden',
        marginVertical: 12,
        backgroundColor: '#F1F5F9', // Light Slate
        position: 'relative',
        borderWidth: 1,
        borderColor: '#E2E8F0'
    },
    fakeMapBg: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative'
    },
    mapGridVer: {
        position: 'absolute',
        width: 1,
        height: '100%',
        backgroundColor: '#E2E8F0',
        left: '50%'
    },
    mapGridHor: {
        position: 'absolute',
        height: 1,
        width: '100%',
        backgroundColor: '#E2E8F0',
        top: '50%'
    },
    mapOverlayCenter: {
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        justifyContent: 'center',
        alignItems: 'center'
    },
    mapTag: {
        marginTop: 4,
        backgroundColor: 'white',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2
    },
    mapTagText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#3B9AFF'
    }
});
