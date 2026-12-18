"use client";

// Єдине місце, де підключено GSAP. Анімації беруть gsap, useGSAP і ScrollTrigger
// лише звідси (import { gsap, useGSAP } from "@/app/(site)/gsap"), не з пакетів напряму.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
