import React from 'react';
import { WebView } from 'react-native-webview';
import { View, ActivityIndicator } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import GoBack from '../../../components/GoBack';

type WebViewParams = {
  WebView: {
    webUrl: string;
  };
};

const WebViewScreen = () => {
  const route = useRoute<RouteProp<WebViewParams, 'WebView'>>();
  const { webUrl } = route.params;

  return (
    <View style={{ flex: 1, paddingHorizontal: 10 }}>
      <View style={{ marginTop: 60, marginBottom: 40 }}>
        <GoBack title="" />
      </View>
      <WebView
        source={{ uri: webUrl }}
        style={{ flex: 1 }}
        renderLoading={() => (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
          </View>
        )}
        startInLoadingState={true}
      />
    </View>
  );
};

export default WebViewScreen;
