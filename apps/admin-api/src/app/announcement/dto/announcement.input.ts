import { InputType } from '@nestjs/graphql';
import { AnnouncementUserType } from '@ridy/database/enums/anouncement-user-type.enum';
import { AppType } from '@ridy/database/enums/app-type.enum';

@InputType()
export class AnnouncementInput {
  title: string;
  description?: string;
  url?: string;
  appType?: AppType;
  userType?: AnnouncementUserType[];
  startAt?: Date;
  expireAt?: Date;
}
