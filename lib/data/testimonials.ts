export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "ASC changed how my kids see learning — they can't wait to go back every week.",
    attribution: "Parent",
    role: "Youth Programming Family",
  },
  {
    id: "t2",
    quote:
      "The workforce development program gave me real skills and real confidence. I walked into my first interview knowing I could do the job.",
    attribution: "Program Graduate",
    role: "Workforce Development",
  },
  {
    id: "t3",
    quote:
      "Having access to a facility like this changes everything for our students. It's not just about the machines — it's the mentorship and the culture.",
    attribution: "Partner Educator",
    role: "School District Partner",
  },
  {
    id: "t4",
    quote:
      "Our robotics team went from a garage to a world-class arena. The support from ASC staff is unmatched.",
    attribution: "Student Team Lead",
    role: "FIRST Robotics",
  },
];
