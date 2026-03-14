export interface chatMessage{
    role : "user" | "model";
    content : string;
}

export interface chatSession{
    sessionId : string;
    messages : chatMessage[];
    lastUpdated : Date;
}