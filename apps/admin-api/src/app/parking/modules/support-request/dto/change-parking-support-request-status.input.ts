import { Field, ID, InputType } from '@nestjs/graphql';
import { ComplaintStatus } from '@ridy/database/enums/complaint-status.enum';

@InputType()
export class ChangeParkingSupportRequestStatusInput {
  @Field(() => ID)
  supportRequestId: number;
  status: ComplaintStatus;
}
