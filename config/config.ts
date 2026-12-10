export { sauceDemoBaseURL, automationExerciseBaseURL, sauceDemoUsername, sauceDemoPassword };

const sauceDemoBaseURL = getRequiredEnv('SAUCEDEMO_BASE_URL');
const automationExerciseBaseURL = getRequiredEnv('AUTOMATION_EXERCISE_BASE_URL');
const sauceDemoUsername = getRequiredEnv('SAUCEDEMO_USERNAME');
const sauceDemoPassword = getRequiredEnv('SAUCEDEMO_PASSWORD');

function getRequiredEnv(name: string): string {
    const value = process.env[name];

    if (!value) {
        throw new Error(`${name} is not defined`);
    }

    return value;
}