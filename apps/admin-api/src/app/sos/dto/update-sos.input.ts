import { InputType } from '@nestjs/graphql';
import { SOSStatus } from '@ridy/database/enums/sos-status.enum';

@InputType()
export class UpdateSosInput {
  status: SOSStatus;
}
