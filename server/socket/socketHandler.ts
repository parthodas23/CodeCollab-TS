import { Server, Socket } from "socket.io";
import Message from "../model/Message";

interface Data {
  projectId: string;
  userName: string;
  userId: string;
  text: string;
}

const socketHandler = (io: Server): void => {
  io.on("connection", (socket: Socket) => {
    socket.on("join-project", (projectId: string) => {
      socket.join(projectId);
    });

    socket.emit("message", "Hello from backend.");

    socket.on(
      "send-message",
      async ({ projectId, userName, userId, text }: Data) => {
        const newMessage = await Message.create({
          projectId,
          userName,
          userId,
          text,
        });

        io.to(projectId).emit("recive-message", newMessage);
      },
    );
  });
};

export default socketHandler;
