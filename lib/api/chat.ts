import { empRequest } from "@/lib/empApi";

export type EmpChatMember = {
  id: number;
  threadId: number;
  employeeId: number | null;
  isManager: boolean;
  memberKey: string;
  joinedAt: string;
  lastReadAt: string | null;
  employeeName: string | null;
};

export type EmpChatMessage = {
  id: number;
  threadId: number;
  senderEmployeeId: number | null;
  senderIsManager: boolean;
  body: string;
  imageUrl?: string;
  createdAt: string;
  senderName: string;
};

export type EmpChatThread = {
  id: number;
  companyName: string;
  kind: string;
  title: string;
  createdByEmployeeId: number | null;
  createdByManagerUserId: number | null;
  createdAt: string;
  updatedAt: string;
  members: EmpChatMember[];
  lastMessage: EmpChatMessage | null;
  messageCount: number | null;
};

export type EmpChatPeer = {
  id: number;
  fullName: string;
  department: string;
  jobTitle: string;
};

export async function fetchMyChatThreads(): Promise<EmpChatThread[]> {
  const rows = await empRequest<EmpChatThread[]>("/chat/threads/");
  return rows || [];
}

export async function fetchMyChatMessages(
  threadId: number,
  limit = 200,
): Promise<EmpChatMessage[]> {
  const rows = await empRequest<EmpChatMessage[]>(
    `/chat/threads/${threadId}/messages/`,
    { query: { limit } },
  );
  return rows || [];
}

export async function fetchMyChatUnreadCount(): Promise<number> {
  const data = await empRequest<{ count: number }>("/chat/unread/");
  return data?.count || 0;
}

export async function fetchMyChatPeers(): Promise<EmpChatPeer[]> {
  const rows = await empRequest<EmpChatPeer[]>("/chat/peers/");
  return rows || [];
}

export async function createMyChatWithManagerApi(): Promise<EmpChatThread> {
  return empRequest<EmpChatThread>("/chat/threads/manager/", { method: "POST" });
}

export async function createMyChatDirectApi(input: {
  peerEmployeeId: number;
  withManager?: boolean;
}): Promise<EmpChatThread> {
  return empRequest<EmpChatThread>("/chat/threads/direct/", {
    method: "POST",
    body: {
      peerEmployeeId: input.peerEmployeeId,
      withManager: input.withManager ?? false,
    },
  });
}

export async function createMyChatGroupApi(input: {
  title?: string;
  peerEmployeeIds: number[];
  withManager?: boolean;
}): Promise<EmpChatThread> {
  return empRequest<EmpChatThread>("/chat/threads/group/", {
    method: "POST",
    body: {
      title: input.title || "",
      peerEmployeeIds: input.peerEmployeeIds,
      withManager: input.withManager ?? false,
    },
  });
}

export async function sendMyChatMessageApi(
  threadId: number,
  body: string,
  imageUrl?: string | null,
): Promise<EmpChatMessage> {
  return empRequest<EmpChatMessage>(`/chat/threads/${threadId}/messages/`, {
    method: "POST",
    body: {
      body: body?.trim() || "",
      imageUrl: imageUrl?.trim() || "",
    },
  });
}

export async function markMyChatThreadReadApi(
  threadId: number,
): Promise<EmpChatThread> {
  return empRequest<EmpChatThread>(`/chat/threads/${threadId}/read/`, {
    method: "POST",
  });
}
