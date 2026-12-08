export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  placeholder: true;
}

/**
 * PLACEHOLDER TESTIMONIALS
 * No verified customer reviews were supplied with the project material.
 * Replace these entries with consented, verified feedback before launch.
 * The UI labels every entry as sample content.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "The team explained the difference between the economy and premium ranges clearly, and helped us choose a finish that suited the project.",
    name: "Sample customer 01",
    role: "Homeowner · sample content",
    placeholder: true,
  },
  {
    quote:
      "Product information and pack sizes were easy to understand. We would like to add more categories to our next order.",
    name: "Sample customer 02",
    role: "Paint contractor · sample content",
    placeholder: true,
  },
  {
    quote:
      "The own-brand business discussion was straightforward. The team walked us through what the plan includes and what needs to be confirmed.",
    name: "Sample customer 03",
    role: "Dealer enquiry · sample content",
    placeholder: true,
  },
];
