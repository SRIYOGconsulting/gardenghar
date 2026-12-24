export const DEFAULT_PROFILE_PIC = "/profile-pic/vicky-hladynets.webp";

const profilePics: Record<string, string> = {
    "Ian dooley": "/profile-pic/joseph-gonzalez.webp",
    "Eric Edwan": "/profile-pic/eric.webp",
    "jurica koletic": "/profile-pic/jurica-koletic.webp",
    "Urvesh Ghelani": "/profile-pic/Urvesh Ghelani.webp",
    "Vince Fleming": "/profile-pic/vince.webp",
    "Mohmmed Hashimy": "/profile-pic/mohmeed.webp",
    "Ali Maktoum": "/profile-pic/ali.webp",
    "Sara Al Hashimy": "/profile-pic/sara.webp",
    "Jakie Neckos" : "/profile-pic/Jakie Neckos.webp",
};

export function getProfilePic(name: string): string {
    return profilePics[name] || DEFAULT_PROFILE_PIC;
}
