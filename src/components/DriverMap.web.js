import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function DriverMap({ latitude = -1.286389, longitude = 36.817223 }) {
  const mapHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      <link rel="stylesheet" href="https://unpkg.com" />
      <script src="https://unpkg.com"></script>
      <style>
        html, body, #map {
          height: 100%;
          width: 100%;
          margin: 0;
          padding: 0;
          background: #0f172a;
        }
      </style>
    </head>
    <body>
      <div id="map"></div>
      <script>
        window.onload = function() {
          // Zoom 16 makes street names and roads large and readable
          const map = L.map('map', {
            zoomControl: false,
            attributionControl: false
          }).setView([${latitude}, ${longitude}], 16);

          // High-contrast dark map tiles with bright white street labels
          L.tileLayer('https://{s}about:sanitized{z}/{x}/{y}{r}.png', {
            maxZoom: 19,
            subdomains: 'abcd'
          }).addTo(map);

          // Glowing green driver marker
          const driverIcon = L.divIcon({
            className: 'driver-marker',
            html: '<div style="width: 18px; height: 18px; background: #22c55e; border: 3px solid #ffffff; border-radius: 50%; box-shadow: 0 0 14px #22c55e;"></div>',
            iconSize: [24, 24],
            iconAnchor: [12, 12]
          });

          L.marker([${latitude}, ${longitude}], { icon: driverIcon }).addTo(map);
        };
      </script>
    </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html: mapHtml }}
        style={styles.webview}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 360,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#334155',
    backgroundColor: '#0f172a',
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});