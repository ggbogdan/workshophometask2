import { check, group } from "k6";
import { requestManager } from "../../requestManager.ts";
import { Params } from "k6/http";

export class GetUserByUserName {
    execute<T extends object>(stepData: T = {} as T) {
        return group('Get User By UserName', function () {
            const userName = (stepData as any).foundUserName || (stepData as any).randomUserName;
            const getUserParams: Params = {
                headers: { 'accept': 'application/json' }
            };
            const resp: any = requestManager.userService.findUserByUserName(userName, getUserParams);
            check(resp, { [`status equals 200 for get user "${userName}"`]: (r) => r.status === 200 });
            let user: {
                username?: string;
                password?: string;
                id?: number;
                firstName?: string;
                lastName?: string;
                email?: string;
                phone?: string;
            };
            try {
                user = JSON.parse(resp.body);
                if (!user || typeof user !== 'object' || Array.isArray(user)) {
                    throw new TypeError('Expected a user object in the response');
                }
            } catch (error) {
                check(resp, { [`response contains a JSON user object for "${userName}"`]: () => false });
                throw error;
            }
            const foundUserName = user.username;
            const foundUserPassword = user.password;
            const foundUserID = user.id;
            check(user, { [`returned username matches requested username "${userName}"`]: () => foundUserName === userName });
            console.log(`User Details for userName ${userName}: ${JSON.stringify(user)}`);
            const { firstName, lastName, email, phone } = user;
            const foundUserProfile = { firstName, lastName, email, phone };
            return { ...stepData, foundUserName, foundUserPassword, foundUserID, foundUserProfile };
        });
    }
}
