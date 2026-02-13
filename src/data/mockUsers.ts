import { User } from "@/types";

export const currentUser: User = {
  id: "u1",
  username: "eventseeker_99",
  displayName: "Alex Rivera",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCP_muEkPYG3g6mTsvj-JxNZJxXDk-lXoVCbjY0JrwlH_KIKOOo-T2WzI3taIijA9wX_utyPhJQFvX_3J0TQyeDq4ig5Qcc9CBiaUEK-l0RHq1loNL3VqbvjBuMGCzinEgpYF55uF_87lXd48COgArDjJgxYrjwTU_d7w4hT2iUYIA03pOxe7S8ISWAz2SFQ_VtWWpz11omQdZYGbQFrG5NLZyMTSM_V8nT46aS8_HJppFwqXFeEwbbJ-qmvTpWjafCRTXpVoR9_MRF",
  bio: "Chasing sunsets and bass drops. 🎵 NYC based | Event Curator",
  followers: "1.2k",
  following: 400,
  eventsCount: 24,
  links: [{ label: "linktr.ee/eventseeker", url: "https://linktr.ee/eventseeker" }],
  isVerified: true
};

export const friends: User[] = [
  {
    id: "f1",
    username: "mia_art",
    displayName: "Mia",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOaHHufKzLZZqumM3PivIEGkGGVB9l3RtBsw4QkAEriaNciedXfPaDfeqCgZgSlhnwhkjw9XAHDxA_vg91T-Luot2RCdVpncXec2cO18lQn7p6qZ3yjx4RIb_ur_91wqgNrUBScVyeg8bMRR6dblXihGdf2tbYjwbcQeasBDJBIzUcb2jw30zI6wSXfrkrZ4wggFsLJrFbTl4TyxJi1NXGJNwT83FUsuDSXZO7HKpxXzK_aJcOkDNmw-32KgNmZcrkrgztOQpbhDun",
    followers: "800",
    following: 200,
    eventsCount: 12
  },
  {
    id: "f2",
    username: "david_vibe",
    displayName: "David",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6HcEC0sc4SHEuZ3EXeQn_7frzHlF7GL0CJ8ydSvE1-IGGNh0qvvJeJakqwkmEwh66rkWIZdj-Xri8prx844Vg1IoEjkWi_T8-B6mXxk3LgRihIeUjaGWX-WbdPW6erU6sLVn5NAhvfp-BYBGwBSjr02B7Lgw9R-57kQ6m5VLdxuU3dyY2fxvpvvvxfDEXgQtClGj-FJxJMhA1G8pyPHyrf6Kju3eN5QVaOvRztrfewDGA6J7cpFeCeA0y7C9KRNN8XmqWIh-bWW-7",
    followers: "2.5k",
    following: 150,
    eventsCount: 45
  }
];
