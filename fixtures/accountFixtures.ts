import { test as base, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { automationExerciseBaseURL } from '../config/config';

interface TestUser {
    email: string;
    password: string;
}

type AccountFixtures = {
    testUser: TestUser;
};

interface CreateAccountResponse {
  responseCode: number;
  message: string;
}


interface DeleteAccountResponse {
  responseCode: number;
  message: string;
}


export const test = base.extend<AccountFixtures>({
    
    testUser: async ({ request }, use) => {

  const email = `patryk-${randomUUID()}@example.com`;
  const password = 'secret';

  const testUser: TestUser = {
    email: email,
    password: password
};
  const createAccountResponse = await request.post(`${automationExerciseBaseURL}/api/createAccount`, 
    {
      multipart: {
            name: 'Patryk',
            email: email,
            password: password,
            firstname: 'Patryk',
            lastname: 'Test',
            address1: 'ul. Havla',
            country: 'Poland',
            state: 'Pomorskie',
            city: 'Gdansk',
            zipcode: '80-177',
            mobile_number: '12345'
        }
    }
);
    const createAccountResponseBody: CreateAccountResponse = await createAccountResponse.json();
    expect(createAccountResponse.status()).toBe(200);
    expect(createAccountResponseBody.responseCode).toBe(201);
    expect(createAccountResponseBody.message).toBe('User created!');
    try {
        await use(testUser);
    }

    finally {
        
const deleteAccountResponse = await request.delete(`${automationExerciseBaseURL}/api/deleteAccount`, 
    {
      multipart: {
            email,
            password
        }
    }
);
console.log('Delete status:', deleteAccountResponse.status());
console.log('Delete content-type:', deleteAccountResponse.headers()['content-type']);
console.log('Delete body:', await deleteAccountResponse.text());

//const deleteAccountResponseBody: DeleteAccountResponse = await deleteAccountResponse.json();
//expect(deleteAccountResponse.status()).toBe(200);
//expect(deleteAccountResponseBody.responseCode).toBe(200);
//expect(deleteAccountResponseBody.message).toBe('Account deleted!');
    }
}
});

 

