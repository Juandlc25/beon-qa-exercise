import { test, expect } from "@playwright/test";

const BASE = "https://restful-booker.herokuapp.com";

test.describe("Restful-Booker — booking lifecycle", () => {
  test("auth → create → read → update checkout → delete → 404", async ({
    request,
  }) => {
    const authRes = await request.post(`${BASE}/auth`, {
      data: { username: "admin", password: "password123" },
    });
    expect(authRes.status()).toBe(200);
    const { token } = (await authRes.json()) as { token: string };
    expect(token).toBeTruthy();

    const bookingBody = {
      firstname: "Jim",
      lastname: "Brown",
      totalprice: 111,
      depositpaid: true,
      bookingdates: {
        checkin: "2018-01-01",
        checkout: "2019-01-01",
      },
      additionalneeds: "Breakfast",
    };

    const createRes = await request.post(`${BASE}/booking`, {
      data: bookingBody,
    });
    expect(createRes.status()).toBe(200);
    const created = (await createRes.json()) as {
      bookingid: number;
      booking: typeof bookingBody;
    };
    const bookingId = created.bookingid;
    expect(bookingId).toBeGreaterThan(0);
    expect(created.booking).toMatchObject(bookingBody);

    const readRes = await request.get(`${BASE}/booking/${bookingId}`);
    expect(readRes.ok()).toBeTruthy();
    const readJson = (await readRes.json()) as {
      firstname: string;
      lastname: string;
      totalprice: number;
      depositpaid: boolean;
      bookingdates: { checkin: string; checkout: string };
      additionalneeds: string;
    };
    expect(readJson).toMatchObject(bookingBody);

    const updatedCheckout = "2020-01-15";
    const updateBody = {
      ...bookingBody,
      bookingdates: {
        ...bookingBody.bookingdates,
        checkout: updatedCheckout,
      },
    };

    const putRes = await request.put(`${BASE}/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
      data: updateBody,
    });
    expect(putRes.status()).toBe(200);
    const putJson = (await putRes.json()) as typeof updateBody;
    expect(putJson.bookingdates.checkout).toBe(updatedCheckout);

    const verifyRes = await request.get(`${BASE}/booking/${bookingId}`);
    expect(verifyRes.ok()).toBeTruthy();
    const afterUpdate = (await verifyRes.json()) as typeof updateBody;
    expect(afterUpdate.bookingdates.checkout).toBe(updatedCheckout);

    const delRes = await request.delete(`${BASE}/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect(delRes.status()).toBe(201);

    const gone = await request.get(`${BASE}/booking/${bookingId}`);
    expect(gone.status()).toBe(404);
  });
});
