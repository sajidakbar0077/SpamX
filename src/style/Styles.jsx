import { Dimensions, StyleSheet } from "react-native";

export const mainColor="#F4F5F9"
export const secondaryColor="#4067E6"
export const activeColor="#6AC76F"
export const textColor="#1e1e1e"
export const tirnaryColor="#ffffff"
export const dangerColor="#FF6B6B"
export const gray="gray"
export const lightGray="#E0E0E0"


const screenHeight = Dimensions.get("window").height
const screenWidth = Dimensions.get("window").width

export const regular="Jost-Regular"
export const light="Jost-Light"
export const medium="Jost-Medium"
export const bold="Jost-Bold"
export const black="Jost-Black"

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mainColor,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 30,
    marginTop: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontFamily: bold,
    color: textColor,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: regular,
    color: gray,
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontFamily: medium,
    color: textColor,
    marginBottom: 12,
  },
  textInput: {
    backgroundColor: tirnaryColor,
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    fontFamily: regular,
    color: textColor,
    minHeight: 180,
    borderWidth: 1,
    borderColor: lightGray,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  charCount: {
    fontSize: 13,
    fontFamily: regular,
    color: gray,
    marginTop: 8,
    textAlign: 'right',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 54,
  },
  primaryButton: {
    backgroundColor: secondaryColor,
    shadowColor: secondaryColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  secondaryButton: {
    backgroundColor: tirnaryColor,
    borderWidth: 1.5,
    borderColor: lightGray,
  },
  buttonText: {
    fontSize: 16,
    fontFamily: medium,
    color: tirnaryColor,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontFamily: medium,
    color: textColor,
  },
  resultContainer: {
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resultSpam: {
    backgroundColor: '#FFF5F5',
    borderLeftWidth: 4,
    borderLeftColor: dangerColor,
  },
  resultSafe: {
    backgroundColor: '#F0FDF4',
    borderLeftWidth: 4,
    borderLeftColor: activeColor,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultTitle: {
    fontSize: 18,
    fontFamily: bold,
    color: textColor,
  },
  resultConfidence: {
    fontSize: 14,
    fontFamily: medium,
    color: gray,
  },
  resultReason: {
    fontSize: 15,
    fontFamily: regular,
    color: textColor,
    lineHeight: 22,
  },
   iconContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  statusText: {
    fontSize: 24,
    fontFamily: 'Jost-Bold',
    textAlign: 'center',
  },
  probabilitySection: {
    backgroundColor: tirnaryColor,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  probabilityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionLabel: {
    fontSize: 14,
    fontFamily: 'Jost-Medium',
    color: gray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  probabilityValue: {
    fontSize: 48,
    fontFamily: 'Jost-Bold',
    color: textColor,
    marginBottom: 16,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  reasonSection: {
    backgroundColor: tirnaryColor,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  reasonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  infoCards: {
    flexDirection: 'row',
    gap: 12,
  },
  infoCard: {
    flex: 1,
    backgroundColor: tirnaryColor,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  infoCardLabel: {
    fontSize: 12,
    fontFamily: 'Jost-Regular',
    color: gray,
  },
  infoCardValue: {
    fontSize: 16,
    fontFamily: 'Jost-Bold',
    color: textColor,
  },
  actionContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    marginBottom: 24,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tipsContainer: {
    backgroundColor: tirnaryColor,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  tipsTitle: {
    fontSize: 18,
    fontFamily: 'Jost-Bold',
    color: textColor,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Jost-Regular',
    color: textColor,
    lineHeight: 20,
  },
})