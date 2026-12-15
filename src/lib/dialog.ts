import { Alert, Platform } from 'react-native';

// React Native Web's Alert.alert is a no-op, so on web these fall back to the browser's own dialogs.

export function notify(title: string, message?: string): void {
  if (Platform.OS === 'web') { window.alert(message ? `${title}\n\n${message}` : title); return; }
  Alert.alert(title, message);
}

export function confirm({ title, message, confirmText, cancelText, destructive = false }: {
  title: string; message?: string; confirmText: string; cancelText: string; destructive?: boolean;
}): Promise<boolean> {
  if (Platform.OS === 'web') return Promise.resolve(window.confirm(message ? `${title}\n\n${message}` : title));
  return new Promise((resolve) => Alert.alert(title, message, [
    { text: cancelText, style: 'cancel', onPress: () => resolve(false) },
    { text: confirmText, style: destructive ? 'destructive' : 'default', onPress: () => resolve(true) },
  ], { cancelable: true, onDismiss: () => resolve(false) }));
}
