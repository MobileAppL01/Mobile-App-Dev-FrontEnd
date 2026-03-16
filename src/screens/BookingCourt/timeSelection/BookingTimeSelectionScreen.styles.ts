
import {
    Dimensions, StyleSheet, Platform

} from 'react-native';
const { width, height } = Dimensions.get('window');
const COLUMN_COUNT = 4;
const SPACING = 12;
const SLOT_WIDTH = (width - 32 - (COLUMN_COUNT - 1) * SPACING) / COLUMN_COUNT;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB'
    },
    backButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: '#F3F4F6'
    },
    headerTitles: {
        flex: 1,
        alignItems: 'center',
        marginHorizontal: 16
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827'
    },
    headerSubtitle: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2
    },
    placeholderIcon: { width: 40 },

    // Sections
    sectionContainer: {
        padding: 16,
        backgroundColor: 'white',
        marginBottom: 8
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#374151',
        marginBottom: 12,
        textTransform: 'uppercase'
    },

    // Date Strip
    dateStripContainer: {
        flexDirection: 'row',
        gap: 6,
        justifyContent: 'space-between'
    },
    dateItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 8,
        backgroundColor: '#F3F4F6'
    },
    dateItemActive: {
        backgroundColor: '#EFF6FF',
        borderWidth: 1,
        borderColor: '#3B82F6'
    },
    dateDayText: {
        fontSize: 10,
        color: '#6B7280',
        marginBottom: 4,
        fontWeight: '600'
    },
    dateNumText: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#374151'
    },
    textActive: {
        color: '#3B82F6'
    },

    // Court Tabs
    courtListContent: {
        gap: 12,
        paddingBottom: 16
    },
    courtTab: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
        borderWidth: 1,
        borderColor: '#E5E7EB'
    },
    courtTabActive: {
        backgroundColor: '#3B82F6',
        borderColor: '#3B82F6'
    },
    courtTabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4B5563'
    },
    courtTabTextActive: {
        color: 'white'
    },

    // Time Grid
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8
    },
    legendMini: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    },
    legendText: {
        fontSize: 10,
        color: '#6B7280'
    },
    dot: { width: 8, height: 8, borderRadius: 2 },
    dotAvailable: { backgroundColor: 'white', borderWidth: 1, borderColor: '#D1D5DB' },
    dotBooked: { backgroundColor: '#E5E7EB' },
    dotSelected: { backgroundColor: '#3B82F6' },

    loadingContainer: {
        padding: 40,
        alignItems: 'center'
    },
    slotCell: {
        width: SLOT_WIDTH,
        height: 48,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1
    },
    slotCellAvailable: {
        backgroundColor: 'white',
        borderColor: '#D1D5DB'
    },
    slotCellBooked: {
        backgroundColor: '#E5E7EB',
        borderColor: '#E5E7EB'
    },
    slotCellSelected: {
        backgroundColor: '#3B82F6',
        borderColor: '#3B82F6'
    },
    slotTextAvailable: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151'
    },
    slotTextBooked: {
        fontSize: 14,
        color: '#9CA3AF',
        textDecorationLine: 'line-through'
    },
    slotTextSelected: {
        fontSize: 14,
        fontWeight: 'bold',
        color: 'white'
    },
    courtTabDisabled: {
        backgroundColor: '#E0E0E0',
        borderColor: '#CCC',
        opacity: 0.6
    },
    courtTabTextDisabled: {
        color: '#999'
    },

    // Footer
    footer: {
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: Platform.OS === 'ios' ? 24 : 12
    },
    footerInfo: { justifyContent: 'center' },
    footerLabel: { fontSize: 12, color: '#6B7280' },
    footerPrice: { fontSize: 18, fontWeight: 'bold', color: '#1F2937' },
    footerSub: { fontSize: 12, color: '#9CA3AF' },
    btnNext: {
        backgroundColor: '#3B82F6',
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 30,
        gap: 8,
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6
    },
    btnDisabled: {
        backgroundColor: '#E5E7EB',
        shadowOpacity: 0,
        elevation: 0
    },
    btnNextText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 15
    }
});
