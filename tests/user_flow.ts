import { stepsManager } from "../apps/stepsManager.ts";

export const options = {
  vus: 1,
  iterations: 1,
  thresholds: { checks: ['rate==1'] },
};

export default function() {
    const logoutUser = stepsManager.userSteps.logoutUser.execute();  
    const createUser = stepsManager.userSteps.createUser.execute(logoutUser);
    const getUser = stepsManager.userSteps.getUserByUserName.execute(createUser);
    const loginUser = stepsManager.userSteps.loginUserByUserNameAndPassword.execute(getUser);
    const updateUserData = stepsManager.userSteps.updateUserData.execute(loginUser);
    const verifyUpdatedUserData = stepsManager.userSteps.verifyUpdatedUserData.execute(updateUserData);
}
