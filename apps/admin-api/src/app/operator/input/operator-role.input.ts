import { InputType } from '@nestjs/graphql';
import { AppType } from '@ridy/database/enums/app-type.enum';
import { OperatorPermission } from '@ridy/database/enums/operator-permission.enum';
import { ParkingPermission } from '@ridy/database/enums/parking-permission.enum';
import { ShopPermission } from '@ridy/database/enums/shop-permission.enum';
import { TaxiPermission } from '@ridy/database/enums/taxi-permissions.enum';

@InputType()
export class OperatorRoleInput {
  title!: string;
  permissions: OperatorPermission[];
  taxiPermissions: TaxiPermission[];
  shopPermissions: ShopPermission[];
  parkingPermissions: ParkingPermission[];
  allowedApps: AppType[];
}
