import { LogoutUser } from "./user-steps/LogoutUser.ts";
import { CreateUser } from "./user-steps/CreateUser.ts";
import { GetUserByUserName } from "./user-steps/GetUserByUserName.ts";
import { LoginUserByUserNameAndPassword } from "./user-steps/LoginUserByUserNameAndPassword.ts";
import { UpdateUserData } from "./user-steps/UpdateUserData.ts";
import { VerifyUpdatedUserData } from "./user-steps/VerifyUpdatedUserData.ts";

export class UserSteps {
    logoutUser = new LogoutUser();
    createUser = new CreateUser();
    getUserByUserName = new GetUserByUserName();
    loginUserByUserNameAndPassword = new LoginUserByUserNameAndPassword();
    updateUserData = new UpdateUserData();
    verifyUpdatedUserData = new VerifyUpdatedUserData();
}
