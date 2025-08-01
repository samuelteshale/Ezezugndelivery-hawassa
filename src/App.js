import React, { useEffect } from "react";
import { requestNotificationPermission, onMessageListener } from "./firebase-config";

function App() {
  useEffect(() => {
    requestNotificationPermission();

    onMessageListener()
      .then((payload) => {
        console.log("Message received. ", payload);
        // Handle the notification payload here
      })
      .catch((err) => console.log("Failed to receive message: ", err));
  }, []);

  return (
    <div className="App">
      {/* ...existing code... */}
    </div>
  );
}

export default App;
