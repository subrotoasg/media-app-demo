import HttpException from '../exceptions/HttpException';
import { CreateMeetingRequest, Meeting } from 'interfaces/meeting.interface';

import { postRestCall, getRestCall } from '../utils/restCall.util';

class IndexService {
  private apiUrl = process.env.TM_API_URL;
  public createMeeting = async (reqBody: any) => {
    const tmApiRequest: any = {
      name: reqBody?.name,
      hostId: reqBody?.hostId,
      hostName: reqBody?.hostName,
      scheduledAt: reqBody?.scheduledAt,
      maxParticipants: reqBody?.maxParticipants || 100,
      features: { "chat": reqBody?.chat || false, "recording": reqBody?.recording || false }
    };
    const createdMeeting = await postRestCall(
      `${this.apiUrl}/rooms`,
      tmApiRequest
    );
    return createdMeeting;
  };

  public joinMeeting = async (reqBody: any) => {
    const tmApiRequest: any = {
      roomId:reqBody?.roomId,
      userId: reqBody?.userId,
      userName: reqBody?.userName,
      role: reqBody?.role,
      photo: reqBody?.photo  || "",
    };
    const joinedMeetingRes = await postRestCall(
      `${this.apiUrl}/embed/join`,
      tmApiRequest
    );

    if (joinedMeetingRes?.success === false) {
      throw new HttpException(400, joinedMeetingRes?.message);
    }

  return {
    url: joinedMeetingRes?.data?.embed_url,
    roomId:joinedMeetingRes?.data?.room?.id,
    name:joinedMeetingRes?.data?.room?.name,
    status:joinedMeetingRes?.data?.room?.status,
    hostName:joinedMeetingRes?.data?.room?.hostName,

  };
  };
}

export default IndexService;
