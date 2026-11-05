import { services as localServices } from "@/lib/websiteContent";

function getServiceList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.services)) return payload.services;
  if (Array.isArray(payload?.data)) return payload.data;
  return null;
}

export async function getServices() {
  const endpoint = process.env.SERVICES_API_URL;
  if (!endpoint) return localServices;

  try {
    const headers = { Accept: "application/json" };
    if (process.env.SERVICES_API_TOKEN) {
      headers.Authorization = `Bearer ${process.env.SERVICES_API_TOKEN}`;
    }
    const response = await fetch(endpoint, {
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok)
      throw new Error(`Services API returned ${response.status}`);
    const services = getServiceList(await response.json());
    if (
      !services ||
      services.some((service) => !service?.slug || !service?.title)
    ) {
      throw new Error(
        "Services API response must be an array of services with slug and title",
      );
    }
    return services;
  } catch (error) {
    console.error(
      "Unable to load services from SERVICES_API_URL; using local content.",
      error,
    );
    return localServices;
  }
}
