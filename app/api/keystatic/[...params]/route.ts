import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "@/keystatic.config";

// API Keystatic: читає й записує кейси у файли проєкту.
export const { POST, GET } = makeRouteHandler({ config });
