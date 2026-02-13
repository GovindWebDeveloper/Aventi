import { Event } from "@/types";

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Neon Night",
    description: "Experience the ultimate neon festival under the stars.",
    date: "Tomorrow",
    time: "10 PM",
    location: {
      address: "200 N Grand Ave",
      venue: "Grand Park Arena",
      city: "Los Angeles",
      lat: 34.0522,
      lng: -118.2437,
    },
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDi16u4EEdVT2YhrR4ubO2IA9HaTWy7tmELF4RlXqIYPS9fruEdPWFOUi9CQf50ur0T3Nr5JSdKVVy_vj8GgqCppzCcI38eU2uhajJD0FcdI2pVBhJoTqA7XTRbLKKAGXc0VQpbkE0SHtSKI1biaNLGlMFylvA-bVI99BXwSDQ6V8a-w2Ky2qn12gRvP1gHWHLRfKmWhAhFrtICTjy3UQ_bHtxlrSWvQvZej4sXmHCahTX_GWdLAI_8XIY8g5eja4GUR5BvaIO7SaGi",
    category: "Music",
    price: 45.0,
    trendingCount: "5.2k",
    isLive: true,
  },
  {
    id: "2",
    title: "Tech Disrupt",
    description: "The future of technology discussed by industry leaders.",
    date: "Fri, Oct 24",
    time: "9 AM",
    location: {
      address: "Downtown Tech Hub",
      venue: "Innovation Center",
      city: "San Francisco",
      lat: 37.7749,
      lng: -122.4194,
    },
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtzvB4XRrUlTIB892wnLpwzb4RYmdlUv6VMl3wuFCnKYMBLjrLmRkodRN1PV4TWdEqJxSP8N_pHKEcjFcvwW2Np8BJlH-H72L0Zj-twR_aiyvQw2Um7wnifFLBbDO6_kqdVgQ_1eL8aVyhawpL1N2fb1qAba5-f7KQFwgvAFIPljhcFAFCVxKEMciPEjxteMHpFCegNYf-G_yFyyqWUzNxO38_2FCFI6hCDdbIdHJ0anpXMIA1WfmeK6KgGm0nFoJkSRE1xmti0xzX",
    category: "Tech",
    price: 120.0,
    trendingCount: "1.2k",
  },
  {
    id: "3",
    title: "Block Party",
    description: "Annual summer block party with local food and music.",
    date: "Sat, Nov 02",
    time: "2 PM",
    location: {
      address: "Sunset Blvd",
      venue: "Street Fair",
      city: "Los Angeles",
      lat: 34.0928,
      lng: -118.3287,
    },
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNVk4UBIwaW20AcREkksx4zu5qlyWs-MYB4cdpPfRE_IAahrLE6qxukyqAwNGDZqROuMqGKkaJCdNylhOy_XIciZDnGZiAA8oNyrXy522rIA-VavLuFaVxJyRSCMpIp5Hm9Oh-zrxUzvISIKvV9XQtvC6yFUONn8fcn66M4jTpfi_EPegc1-W62Vyyf4Dzb4G1U7QsDBXHzCvyMGfY0r2s_5HqAbl8ighqrmzIo5skNaXADQ2206a8Tv9usJkLuvUNfwanbK5yZvqt",
    category: "Workshops",
    price: 0,
    trendingCount: "8.9k",
  }
];

export const categories = [
  { id: "music", label: "Concerts", icon: "music_note", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAizucGNYQJPl5idojsbSEtNp8c-ZfPwR5gvvyVh8HbAIJKPIGwRvzTJnJJfBRPdnPmyPNsmufAca-4oS5M-6owVj81oZ7odLQ7qRC7RDP-b5_41Fmchm8r8HNuG_bYwMFrnas26l2mHS_4KdbaxrkYjgWKd8u8QyvYkfH9cUgt3-M97N6UMx4dYdTIZDOR3JfNZVkXHLCTX8NhK8zBzx0k65fJMkMHZ2q-6ff8v5pQueTdN2ORRwgg-Ue0ADihvkIYbVxBeeq58J9o" },
  { id: "tech", label: "Tech", icon: "code", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSpOI1RHW_Dnh8mThL36pss7Q3sBJPkEfnN3rwdnPRz1xi1h75H1YTimE5CJvBVMXTKXct1oEnEc1kWc13suFfmhadjiL-e2V8qjjuATPEwQJoPpC_000yQXGon5dVrXrZqJP4d4AxjcfE5Mbs5pJfrN2Kk30lOOyHf7n9Qa9tXSgLnTdc2u8O6x3Thbr49v9KO56DTSfayCuGUVEwRA9yERmk2uXBUTmGYms8cIVpTiEsaB4tCRiU1qtwAjCdG4mC13KC5TiYkSh1" },
  { id: "workshops", label: "Workshops", icon: "palette", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDYCjok6xhajcs1ptBvGwHaOythv-eqwpSkDwlQ4FCrwrJEwwneZeXtAcestoY1VLdkAc1-CPHqtPB1WhDGr9nG1qGmGObIjxaAO-4wtwYGNtZcaxX0C6Oy98BPEPf1qXVO1prohdR_XzSBM9MULOHyf2Vz5jDNf2-GtwjuxcJlEZS5_bsQMFBNpv2czRWaFsAWoQjBI_1BqrzAhGQx-ihvZrb50ZF1UtwjrRP8Bs-MwapecqmgFLR4MzYIMl25FPeg-pDO7nB90zgA" },
  { id: "nightlife", label: "Nightlife", icon: "nightlife", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2ElwB4Hoc3noVtQkAZ5vdeBjQwCB1iO3kbJDAcfndjVTHraVrR54wsA_9hS2HWfpk_FV3U2REfn0Q-VJ03_QqiFdGT0aas1-AsqsQLRqw_cMQIX38WfnL4crp0Gsq3gN5YdjoDBDJqHZs8pUHlwbSx9zV5I_IvVZ2pRlU_IMPXANAiEbEY5NNi7e8JRq95y13ofnBl18m27rNztWJLPfKeg-eovkDkJfhIFy8lRJPoD_s0pCQEjw5POO3kOJQwHkM9uMbcbI6ENEm" },
];
