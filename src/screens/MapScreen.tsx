import React, { useRef, useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  Pressable,
  Image,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import WebView from 'react-native-webview';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, radius, space } from '../tokens';
import { Icon, Price } from '../components';
import { PROPERTIES } from '../tokens/data';
import type { Property } from '../tokens/data';

const { height: SCREEN_H } = Dimensions.get('window');

// TabBar floats at bottom: 0 and is ~82px tall (54px bar + 8px padding + ~20px safe area).
// Positioning the sheet above it so it's never hidden behind the nav bar.
const TAB_BAR_H = 82;
const SHEET_COLLAPSED = 260;             // shows handle + header + ~1.5 cards
const SHEET_EXPANDED  = SCREEN_H * 0.72; // 72% of screen when open

const COORDS: [number, number][] = [
  [19.0596, 72.8295], // Bandra West
  [19.1075, 72.8263], // Juhu
  [19.1335, 72.8119], // Versova
  [19.1176, 72.9060], // Powai
  [19.0178, 72.8478], // Dadar West
  [18.9988, 72.8284], // Lower Parel
];

// ─── Leaflet HTML (built once, never recreated) ───────────────────────────────
function buildMapHtml(markers: { id: string; lat: number; lng: number; price: number; unit: string }[]) {
  const data = JSON.stringify(markers);
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body,#map{width:100%;height:100%;overflow:hidden;background:#F4F4F2}
.leaflet-control-zoom,.leaflet-control-attribution{display:none!important}
.pm{
  background:#FFFFFF;
  border:1.5px solid rgba(10,10,10,0.10);
  border-radius:999px;
  padding:5px 11px;
  font-size:12px;
  font-weight:700;
  color:#0A0A0A;
  white-space:nowrap;
  box-shadow:0 2px 8px rgba(0,0,0,0.14);
  cursor:pointer;
  transition:transform 0.15s ease,background 0.15s ease;
  letter-spacing:-0.01em;
}
.pm.sel{background:#0A0A0A;color:#FFFFFF;border-color:#0A0A0A;transform:scale(1.1)}
</style>
</head>
<body>
<div id="map"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
var map=L.map('map',{zoomControl:false,attributionControl:false}).setView([19.054,72.8777],12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(map);

var props=${data};
var mkrs={};
var sel=null;

props.forEach(function(p){
  var lbl=p.unit==='Cr'?'₹'+p.price+'Cr':'₹'+p.price+'L';
  var icon=L.divIcon({
    html:'<div class="pm" id="m'+p.id+'">'+lbl+'</div>',
    className:'',
    iconSize:null,
    iconAnchor:[0,14]
  });
  var mk=L.marker([p.lat,p.lng],{icon:icon}).addTo(map);
  mk.on('click',function(){
    selectPin(p.id);
    window.ReactNativeWebView.postMessage(JSON.stringify({type:'tap',id:p.id}));
  });
  mkrs[p.id]=mk;
});

function selectPin(id){
  if(sel){var pe=document.getElementById('m'+sel);if(pe)pe.classList.remove('sel');}
  sel=id;
  var ce=document.getElementById('m'+id);if(ce)ce.classList.add('sel');
}

function handleMsg(e){
  try{
    var d=JSON.parse(e.data);
    if(d.type==='select'){
      selectPin(d.id);
      var p=props.find(function(x){return x.id===d.id;});
      if(p) map.setView([p.lat,p.lng],14,{animate:true,duration:0.5});
    }
  }catch(err){}
}
window.addEventListener('message',handleMsg);
document.addEventListener('message',handleMsg);

map.whenReady(function(){
  setTimeout(function(){
    window.ReactNativeWebView.postMessage(JSON.stringify({type:'ready'}));
  },400);
});
</script>
</body>
</html>`;
}

// ─── Pin styles (before PropertyPin) ─────────────────────────────────────────
// (pins live inside WebView now — no native pin component needed)

// ─── Sheet card styles (before SheetCard) ────────────────────────────────────
const cardStyles = StyleSheet.create({
  pressable: {},
  pressablePressed: { opacity: 0.72 },
  card: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.fg5,
  },
  photo: {
    width: 80,
    height: 80,
    borderRadius: radius.md,
    backgroundColor: colors.bg3,
    flexShrink: 0,
  },
  body: {
    flex: 1,
    flexDirection: 'column',
    gap: 3,
    justifyContent: 'center',
  },
  area: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.08,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: textSizes.h4,
    color: colors.fg1,
    letterSpacing: -0.01 * 22,
    lineHeight: 22 * 1.1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginTop: 4,
  },
  meta: {
    fontFamily: fonts.sans,
    fontSize: textSizes.caption,
    color: colors.fg3,
  },
});

function SheetCard({ property, onPress }: { property: Property; onPress: (id: string) => void }) {
  return (
    <Pressable
      onPress={() => onPress(property.id)}
      style={({ pressed }) => pressed ? cardStyles.pressablePressed : cardStyles.pressable}
    >
      <View style={cardStyles.card}>
        <Image source={{ uri: property.photo }} style={cardStyles.photo} resizeMode="cover" />
        <View style={cardStyles.body}>
          <Text style={cardStyles.area} numberOfLines={1}>
            {property.area.toUpperCase()}
          </Text>
          <Text style={cardStyles.title} numberOfLines={2}>
            {property.title}
          </Text>
          <View style={cardStyles.footer}>
            <Price value={property.price} unit={property.unit} size={20} />
            <Text style={cardStyles.meta}>{property.bhk} BHK · {property.sqft.toLocaleString()} ft²</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

// ─── Screen styles (before MapScreen) ────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg3 },

  // Map sits behind everything
  mapWrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  map: { flex: 1 },

  // Skeleton shown while tiles load
  skeleton: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: colors.bg3,
  },

  // Search bar
  searchOverlay: {
    position: 'absolute',
    left: space[4],
    right: space[4],
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.bg0,
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 16 },
      android: { elevation: 6 },
    }),
  },
  searchPlaceholder: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: textSizes.body,
    color: colors.fg4,
  },
  filterBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.bg2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // My location button
  locBtn: {
    position: 'absolute',
    right: 16,
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.bg0,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8 },
      android: { elevation: 4 },
    }),
  },

  // Bottom sheet — bottom is set dynamically (TAB_BAR_H) in JSX
  sheet: {
    position: 'absolute',
    left: 0, right: 0,
    backgroundColor: colors.bg0,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: -6 }, shadowOpacity: 0.08, shadowRadius: 24 },
      android: { elevation: 12 },
    }),
  },
  handleArea: {
    paddingHorizontal: space[4],
    paddingTop: 12,
    paddingBottom: 8,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.fg5,
    alignSelf: 'center',
    marginBottom: 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  sheetTitle: {
    fontFamily: fonts.display,
    fontSize: textSizes.h3,
    color: colors.fg1,
    letterSpacing: -0.02 * 28,
  },
  sheetCount: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
  },
  sheetScroll: { flex: 1 },
  sheetContent: { paddingHorizontal: space[4], paddingBottom: 100 },
});

// ─── MapScreen ────────────────────────────────────────────────────────────────
interface MapScreenProps {
  onOpenListing: (id: string) => void;
}

export function MapScreen({ onOpenListing }: MapScreenProps) {
  const insets = useSafeAreaInsets();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const mapOpacity = useRef(new Animated.Value(0)).current;

  // Sheet drag
  const sheetY = useRef(new Animated.Value(SHEET_COLLAPSED)).current;
  const lastY  = useRef(SHEET_COLLAPSED);
  const [expanded, setExpanded] = useState(false);

  // HTML built once
  const mapHtml = useMemo(() => {
    const data = PROPERTIES.map((p, i) => ({
      id: p.id,
      lat: COORDS[i][0],
      lng: COORDS[i][1],
      price: p.price,
      unit: p.unit,
    }));
    return buildMapHtml(data);
  }, []);

  const webViewRef = useRef<any>(null);

  const snapTo = useCallback((target: number) => {
    lastY.current = target;
    setExpanded(target === SHEET_EXPANDED);
    Animated.spring(sheetY, {
      toValue: target,
      useNativeDriver: false,
      damping: 20,
      stiffness: 180,
    }).start();
  }, [sheetY]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 4,
      onPanResponderMove: (_, g) => {
        // dy is negative when dragging UP (expanding), so negate to increase height
        const next = Math.min(SHEET_EXPANDED, Math.max(SHEET_COLLAPSED, lastY.current - g.dy));
        sheetY.setValue(next);
      },
      onPanResponderRelease: (_, g) => {
        const current = lastY.current - g.dy;
        const mid = (SHEET_COLLAPSED + SHEET_EXPANDED) / 2;
        snapTo(current >= mid ? SHEET_EXPANDED : SHEET_COLLAPSED);
      },
    }),
  ).current;

  const handleMarkerPress = useCallback((id: string) => {
    setSelectedId(id);
    snapTo(SHEET_EXPANDED);
  }, [snapTo]);

  const handleWebViewMessage = useCallback((event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'ready') {
        setMapReady(true);
        Animated.timing(mapOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }).start();
      } else if (data.type === 'tap') {
        handleMarkerPress(data.id);
      }
    } catch (_) {}
  }, [handleMarkerPress, mapOpacity]);

  const displayProperties = selectedId
    ? [PROPERTIES.find(p => p.id === selectedId)!, ...PROPERTIES.filter(p => p.id !== selectedId)]
    : PROPERTIES;

  return (
    <View style={styles.root}>
      {/* Leaflet map in WebView */}
      <Animated.View style={[styles.mapWrap, { opacity: mapOpacity }]}>
        <WebView
          ref={webViewRef}
          style={styles.map}
          source={{ html: mapHtml }}
          originWhitelist={['*']}
          javaScriptEnabled
          domStorageEnabled
          onMessage={handleWebViewMessage}
          scrollEnabled={false}
          bounces={false}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          overScrollMode="never"
          androidHardwareAccelerationDisabled={false}
        />
      </Animated.View>

      {/* Skeleton shown until map tiles paint */}
      {!mapReady && <View style={styles.skeleton} />}

      {/* Search bar overlay */}
      <View style={[styles.searchOverlay, { top: insets.top + 12 }]}>
        <View style={styles.searchBar}>
          <Icon name="search" size={18} color={colors.fg3} />
          <Text style={styles.searchPlaceholder}>Search area or landmark…</Text>
          <Pressable style={styles.filterBtn}>
            <Icon name="sliders" size={16} color={colors.fg2} />
          </Pressable>
        </View>
      </View>

      {/* My location button — 16px above the collapsed sheet */}
      <Pressable style={[styles.locBtn, { bottom: TAB_BAR_H + SHEET_COLLAPSED + 16 }]}>
        <Icon name="map-pin" size={18} color={colors.fg1} />
      </Pressable>

      {/* Bottom sheet — sits above TabBar; whole sheet draggable when collapsed */}
      <Animated.View
        style={[styles.sheet, { height: sheetY, bottom: TAB_BAR_H }]}
        {...(!expanded ? panResponder.panHandlers : {})}
      >
        {/* Handle strip — always the drag target when expanded */}
        <View
          {...(expanded ? panResponder.panHandlers : {})}
          style={styles.handleArea}
        >
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>
              {selectedId
                ? PROPERTIES.find(p => p.id === selectedId)?.area ?? 'Nearby'
                : 'Nearby properties'}
            </Text>
            <Text style={styles.sheetCount}>{PROPERTIES.length} listings</Text>
          </View>
        </View>

        <ScrollView
          style={styles.sheetScroll}
          contentContainerStyle={styles.sheetContent}
          showsVerticalScrollIndicator={false}
          scrollEnabled={expanded}
        >
          {displayProperties.map(p => (
            <SheetCard key={p.id} property={p} onPress={onOpenListing} />
          ))}
        </ScrollView>
      </Animated.View>
    </View>
  );
}
