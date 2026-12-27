import { check, group } from "k6";
import { GetUserByUserName } from "./GetUserByUserName.ts";

export class VerifyUpdatedUserData {
    private getUserByUserName = new GetUserByUserName();

    execute<T extends object>(stepData: T = {} as T) {
        const getUserByUserName = this.getUserByUserName;
        return group('Verify Updated User Data', function () {
            const { expectedUserProfile, foundUserName } = stepData as any;
            const getUserAfterUpdate = getUserByUserName.execute(stepData);
            check(getUserAfterUpdate.foundUserProfile, {
                [`updated first name was saved for user "${foundUserName}"`]: (profile) => profile.firstName === expectedUserProfile.firstName,
                [`updated last name was saved for user "${foundUserName}"`]: (profile) => profile.lastName === expectedUserProfile.lastName,
                [`updated email was saved for user "${foundUserName}"`]: (profile) => profile.email === expectedUserProfile.email,
                [`updated phone was saved for user "${foundUserName}"`]: (profile) => profile.phone === expectedUserProfile.phone
            });
            return { ...getUserAfterUpdate };
        });
    }
}
