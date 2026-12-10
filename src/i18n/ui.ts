import type { Locale } from "./routes";

export const languages = {
  en: { name: "English", htmlLang: "en-GB", label: "EN" },
};

export const ui = {
  en: {
    "nav.home": "Home",
    "nav.history": "History",
    "nav.gallery": "Gallery",
    "nav.contact": "Contact",
    "header.skip": "Skip to main content",
    "header.nav": "Main navigation",
    "header.menu": "Menu",
    "header.close": "Close",
    "header.languages": "Choose a language",
    "footer.nav": "Footer navigation",
    "socials.label": "Bueni on social media",
    "footer.copyright": "Bueni, Lagos, Portugal",
    "footer.credit": "Website created by",
    "today.openNow": "Open now, until midnight.",
    "today.openFromMidday": "Open today from midday until midnight.",
    "today.openFrom4pm": "Open today from 4pm until midnight.",
    "today.closedWednesday": "Closed today. We're open again tomorrow from 4pm.",
    "today.closedTonightMidday": "Closed for tonight. We open again at midday.",
    "today.closedTonight4pm": "Closed for tonight. We open again at 4pm.",
    "lightbox.close": "Close",
    "lightbox.previous": "Previous photo",
    "lightbox.next": "Next photo",
    "lightbox.counter": "Photo {current} of {total}",
    "hours.today": "Today",
    "hours.closed": "Closed",
    "hours.monday": "Monday",
    "hours.tuesday": "Tuesday",
    "hours.wednesday": "Wednesday",
    "hours.thursday": "Thursday",
    "hours.friday": "Friday",
    "hours.saturday": "Saturday",
    "hours.sunday": "Sunday",
    "hours.mondayShort": "Mon",
    "hours.tuesdayShort": "Tue",
    "hours.wednesdayShort": "Wed",
    "hours.thursdayShort": "Thu",
    "hours.fridayShort": "Fri",
    "hours.saturdayShort": "Sat",
    "hours.sundayShort": "Sun",
  },
} as const;

export type UiKey = keyof (typeof ui)[Locale];
