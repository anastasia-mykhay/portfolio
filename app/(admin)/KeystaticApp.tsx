"use client";

import { makePage } from "@keystatic/next/ui/app";
import config from "@/keystatic.config";

// Інтерфейс адмінки Keystatic (клієнтський).
export const KeystaticApp = makePage(config);
