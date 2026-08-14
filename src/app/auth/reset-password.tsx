import { Redirect, useLocalSearchParams } from 'expo-router';
export default function ResetPasswordLink() {
  const { token } = useLocalSearchParams<{ token?: string }>();
  return <Redirect href={{ pathname: '/update-password', params: { token: token || '' } }} />;
}
