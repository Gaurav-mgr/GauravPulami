/* About copy. Plain strings are normal text; { b } entries are underlined. */
export const ABOUT_COPY = [
  [
    "I am a third-year BCA student who genuinely loves diving into new challenges and exploring concepts that I've yet to understand. That very curiosity has driven me to build a strong technical foundation spanning",
    { b: "Java, C#, PHP," },
    "and modern full-stack frameworks like",
    { b: "React, Laravel, and .NET," },
    "paired with a sharp eye for UI/UX design using tools like",
    { b: "Figma and the Adobe suite." },
  ],
  [
    "When I'm not attached to the computer being a geek, I enjoy sketching, cycling, gaming, traveling, and exploring new tech trends. These hobbies not only keep me active but also fuel my creativity and problem-solving skills, which I bring into my development work.",
  ],
];

/* Background while the About copy and portrait are on screen. */
export const ABOUT_NIGHT = {
  bg: "#dde3eb98", // purplish black
  text: "#4a1b43", // About copy colour on that background (must be a real colour value)
  fade: 0.6, // seconds to change colour
  enterAt: 0.82, // turns dark this far through the title -> About slide (0 to 1)
  leaveAt: 0.2, // turns light once this share of a screen has scrolled up towards Skills
};
