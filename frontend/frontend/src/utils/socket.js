import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

let stompClient = null;

export const connectSocket = (onMessageReceived) => {
  stompClient = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    onConnect: () => {
      stompClient.subscribe("/topic/messages", (msg) => {
        const data = JSON.parse(msg.body);
        onMessageReceived(data);
      });
    },
  });

  stompClient.activate();
};

export const sendMessageSocket = (message) => {
  if (stompClient && stompClient.connected) {
    stompClient.publish({
      destination: "/app/chat.send",
      body: JSON.stringify(message),
    });
  }
};