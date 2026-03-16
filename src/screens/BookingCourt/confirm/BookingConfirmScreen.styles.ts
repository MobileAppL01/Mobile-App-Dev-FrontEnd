import {
    Dimensions, StyleSheet

} from 'react-native';
const { width, height } = Dimensions.get('window');
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
    },
    backButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: '#F9FAFB',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 100,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#374151',
        marginBottom: 12,
        marginTop: 20,
        marginLeft: 4
    },
    // Ticket Styles
    ticketContainer: {
        backgroundColor: 'transparent',
    },
    ticketUpper: {
        backgroundColor: 'white',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        padding: 20,
    },
    ticketLower: {
        backgroundColor: 'white',
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
        padding: 20,
    },
    dashedLineContainer: {
        height: 20,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'transparent',
        zIndex: 10
    },
    halfCircleLeft: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#F3F4F6', // match screen bg
        marginLeft: -10,
    },
    halfCircleRight: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#F3F4F6', // match screen bg
        marginRight: -10,
    },
    dashedLine: {
        flex: 1,
        height: 1,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderStyle: 'dashed',
        borderRadius: 1,
        backgroundColor: 'white'
    },
    // Inside Ticket
    clubInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: '#FEF3C7',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12
    },
    clubName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827'
    },
    clubAddress: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2
    },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: 16
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
        alignItems: 'center'
    },
    label: {
        fontSize: 12,
        color: '#9CA3AF',
        marginBottom: 4
    },
    value: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1F2937'
    },
    priceLabel: {
        fontSize: 14,
        color: '#6B7280'
    },
    priceValue: {
        fontSize: 14,
        fontWeight: '500',
        color: '#374151'
    },
    totalLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1F2937'
    },
    totalValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#F59E0B'
    },
    // Form
    formCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
    },
    inputGroup: {
        marginBottom: 16
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: '#374151',
        marginBottom: 8
    },
    input: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        color: '#111827'
    },
    // Payment
    columnGap: {
        flexDirection: 'column',
        gap: 12
    },
    paymentCard: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    paymentCardActive: {
        borderColor: '#3B9AFF',
        backgroundColor: '#EFF6FF'
    },
    paymentMethodHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4
    },
    paymentText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#374151',
        marginLeft: 10
    },
    paymentTextActive: {
        color: '#3B9AFF'
    },
    paymentSubtext: {
        fontSize: 13,
        color: '#6B7280',
        marginLeft: 34 // Align with text above (24 icon + 10 margin)
    },
    // Footer
    footer: {
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    footerTotalLabel: {
        fontSize: 12,
        color: '#6B7280'
    },
    footerTotalValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937'
    },
    confirmButton: {
        backgroundColor: '#3B9AFF',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 12
    },
    confirmButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16
    },
    promoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginBottom: 8,
        marginTop: 4,
        backgroundColor: '#F9FAFB'
    },
    promoItemActive: {
        borderColor: '#EF4444',
        backgroundColor: '#FEF2F2'
    },
    promoCode: {
        fontWeight: 'bold',
        color: '#374151',
        fontSize: 14
    },
    promoDesc: {
        fontSize: 12,
        color: '#6B7280'
    }
});