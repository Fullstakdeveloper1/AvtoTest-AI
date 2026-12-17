import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Colors } from '../theme/colors';
import { Question, Language } from '../types';
import { getTranslation } from '../i18n/translations';

interface RoadSituationViewProps {
  question: Question;
  language?: Language;
}

export const RoadSituationView: React.FC<RoadSituationViewProps> = ({
  question,
  language = 'uz-lat',
}) => {
  const { imageUrl, imageSource, roadSituation, situationType } = question;
  const t = getTranslation(language);

  // 1. Agar to'g'ridan-to'g'ri rasm bo'lsa
  if (imageSource || imageUrl) {
    return (
      <View style={styles.imageContainer}>
        <Image
          source={imageSource ? imageSource : { uri: imageUrl }}
          style={styles.realImage}
          resizeMode="contain"
        />
        <View style={styles.imageBadge}>
          <Text style={styles.imageBadgeText}>{t.photoBadge}</Text>
        </View>
      </View>
    );
  }

  // 2. Agar vaziyatli grafik sxema bo'lsa
  if (roadSituation || situationType) {
    const sit = roadSituation || { type: situationType || 'crossroad_priority' };

    const getSituationTitle = () => {
      switch (sit.type) {
        case 'crossroad_priority':
          return t.sitPriority;
        case 'crossroad_equal':
          return t.sitEqual;
        case 'traffic_light':
          return t.sitTrafficLight;
        case 'road_sign':
          return t.sitRoadSign;
        case 'roundabout':
          return t.sitRoundabout;
        case 'regulator':
          return t.sitRegulator;
        default:
          return t.sitGeneral;
      }
    };

    return (
      <View style={styles.diagramContainer}>
        {/* Yuqori belgi / ma'lumot qatori */}
        <View style={styles.diagramHeader}>
          <View style={styles.situationTypeBadge}>
            <Text style={styles.situationTypeBadgeText}>{getSituationTitle()}</Text>
          </View>
        </View>

        {/* GRAFIK CHORRAHA MODELI */}
        <View style={styles.crossroadCanvas}>
          {/* Asfalt chiziqlari */}
          <View style={styles.verticalRoad} />
          <View style={styles.horizontalRoad} />
          <View style={styles.centerJunction} />

          {/* Svetofor */}
          {sit.type === 'traffic_light' && (
            <View style={styles.trafficLightBox}>
              <View style={[styles.lightBulb, sit.trafficLightState === 'red' && styles.lightRed]} />
              <View style={[styles.lightBulb, sit.trafficLightState === 'yellow' && styles.lightYellow]} />
              <View style={[styles.lightBulb, sit.trafficLightState === 'green' && styles.lightGreen]} />
            </View>
          )}

          {/* Asosiy Yo'l Belgisi */}
          {sit.type === 'crossroad_priority' && (
            <View style={styles.prioritySignBadge}>
              <Text style={{ fontSize: 16 }}>🔶</Text>
              <Text style={styles.prioritySignText}>{t.priorityMainRoad}</Text>
            </View>
          )}

          {/* Chorrahadagi transport vositalari */}
          {sit.vehicles && sit.vehicles.length > 0 ? (
            sit.vehicles.map((v, i) => (
              <View
                key={v.id || i}
                style={[
                  styles.vehicleCard,
                  { borderColor: v.color },
                ]}
              >
                <Text style={{ fontSize: 18 }}>{v.isSpecial ? '🚑' : '🚗'}</Text>
                <Text style={[styles.vehicleLabel, { color: v.color }]}>
                  {v.name}
                  {v.direction === 'left' && ' ↰'}
                  {v.direction === 'right' && ' ↱'}
                  {v.direction === 'straight' && ' ↑'}
                </Text>
              </View>
            ))
          ) : (
            <View style={styles.defaultVehiclesRow}>
              <View style={[styles.vehicleCard, { borderColor: '#3B82F6' }]}>
                <Text style={{ fontSize: 18 }}>🚙</Text>
                <Text style={[styles.vehicleLabel, { color: '#60A5FA' }]}>{t.blueCar} ↑</Text>
              </View>
              <View style={[styles.vehicleCard, { borderColor: '#EF4444' }]}>
                <Text style={{ fontSize: 18 }}>🚗</Text>
                <Text style={[styles.vehicleLabel, { color: '#F87171' }]}>{t.redCar} ↰</Text>
              </View>
            </View>
          )}
        </View>

        {sit.notes && (
          <Text style={styles.diagramNoteText}>ℹ️ {sit.notes}</Text>
        )}
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  imageContainer: {
    width: '100%',
    height: 220,
    backgroundColor: '#0F172A',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  realImage: {
    width: '95%',
    height: '95%',
  },
  imageBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  imageBadgeText: {
    color: Colors.cyan,
    fontSize: 12,
    fontWeight: '700',
  },
  diagramContainer: {
    backgroundColor: '#0F172A',
    borderRadius: 20,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  diagramHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  situationTypeBadge: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  situationTypeBadgeText: {
    color: Colors.cyanLight,
    fontSize: 12,
    fontWeight: '700',
  },
  crossroadCanvas: {
    height: 180,
    backgroundColor: Colors.cardElevated,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  verticalRoad: {
    position: 'absolute',
    width: 60,
    height: '100%',
    backgroundColor: '#0F172A',
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderLeftColor: '#334155',
    borderRightColor: '#334155',
  },
  horizontalRoad: {
    position: 'absolute',
    height: 60,
    width: '100%',
    backgroundColor: '#0F172A',
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderTopColor: '#334155',
    borderBottomColor: '#334155',
  },
  centerJunction: {
    position: 'absolute',
    width: 60,
    height: 60,
    backgroundColor: '#0F172A',
  },
  prioritySignBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.accentAmber,
  },
  prioritySignText: {
    color: Colors.accentAmber,
    fontSize: 11,
    fontWeight: '700',
  },
  trafficLightBox: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#0B0F19',
    padding: 4,
    borderRadius: 8,
    gap: 3,
    borderWidth: 1,
    borderColor: '#475569',
  },
  lightBulb: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#334155',
  },
  lightRed: { backgroundColor: '#EF4444' },
  lightYellow: { backgroundColor: '#F59E0B' },
  lightGreen: { backgroundColor: '#10B981' },
  defaultVehiclesRow: {
    flexDirection: 'row',
    gap: 20,
    zIndex: 10,
  },
  vehicleCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    zIndex: 10,
  },
  vehicleLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  diagramNoteText: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
});
