import { test as base, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { automationExerciseBaseURL } from '../config/config';

interface TestUser {
    email: string;
    password: string;
}

interface ShoppingData extends TestUser {
    name: string;
    price: string;
}

type ShoppingFixtures = {
    shoppingData: ShoppingData;
};

interface CreateAccountResponse {
  responseCode: number;
  message: string;
}


interface DeleteAccountResponse {
  responseCode: number;
  message: string;
}

interface Product {
    id: number;
    name: string;
    price: string;
    brand: string;
    category: {
        usertype: {
            usertype: string;
        };
        category: string;
    };
}

interface ProductsResponse {
    responseCode: number;
    products: Product[];
}


export const test = base.extend<ShoppingFixtures>({
    
    shoppingData: async ({ request }, use) => {

        // wygenerowanie unikalnego adresu email i hasła
  const email = `patryk-${randomUUID()}@example.com`;
  const password = 'secret';

  const testUser: TestUser = {
    email: email,
    password: password
};

// Utworzenie konta przez api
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
    // Pobranie listy produktow przez api
    const getProductsListResponse = await request.get(`${automationExerciseBaseURL}/api/productsList`);
    const getProductsListResponseBody : ProductsResponse = await getProductsListResponse.json();
    expect(getProductsListResponse.status()).toBe(200);
    expect(getProductsListResponseBody.products.length).toBeGreaterThan(0);
    // wybranie losowego przedmiotu do dalszych testów
    const randomIndex = Math.floor(Math.random() * getProductsListResponseBody.products.length);
    const randomProduct = getProductsListResponseBody.products[randomIndex];
    if (!randomProduct) {
    throw new Error('Failed to select a random product');
}

    const shoppingData: ShoppingData = {
        ...testUser,
        name: randomProduct.name,
        price: randomProduct.price
    };

        await use(shoppingData);
    }


    finally {
// cleanup - usuniecie konta        
const deleteAccountResponse = await request.delete(`${automationExerciseBaseURL}/api/deleteAccount`, 
    {
      multipart: {
            email,
            password
        }
    }
);

const deleteAccountResponseBody: DeleteAccountResponse = await deleteAccountResponse.json();
expect(deleteAccountResponse.status()).toBe(200);
expect(deleteAccountResponseBody.responseCode).toBe(200);
expect(deleteAccountResponseBody.message).toBe('Account deleted!');
    }
}
});