import { Notifier } from 'react-native-notifier';
import Colors from '../style/Colors';
import CustomAlert from '../components/CustomAlert';

export function handleError(error) {
  if (error.response) {
    Notifier.showNotification({
      title: 'Error',
      description: error.response.data.message,
      Component: CustomAlert,
      duration: 5000,
      componentProps: {
        alertType: 'error',
        backgroundColor: Colors.RED,
      },
      success: false,
    });
  }
}

/**
 * function to logout for wrong authentication
 *
 * @export
 * @param {*} error
 * @param {*} logOut
 */
export function handleAuthError(error, logOut) {
  if (error.response.status === 403) {
    Notifier.showNotification({
      title: 'SignIn',
      description: error.response.data.message,
      Component: CustomAlert,
      duration: 5000,
      componentProps: {
        alertType: 'error',
        backgroundColor: Colors.RED,
      },
      success: false,
    });
    logOut();
  }
}
