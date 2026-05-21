"use server";

import { backendClient } from "@/sanity/lib/backendClient";

export interface AddressInput {
  name: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export async function saveAddress(data: AddressInput) {
  const doc = {
    _type: "address",
    name: data.name,
    email: data.email,
    address: data.address,
    city: data.city,
    state: data.state,
    zip: data.zip,
    default: false,
    createdAt: new Date().toISOString(),
  };

  const result = await backendClient.create(doc);
  return result;
}
