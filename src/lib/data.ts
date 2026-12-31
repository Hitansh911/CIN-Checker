// Fictional demo data. None of these companies or people are real.
export const directors = [
  { din: "90000001", name: "Asha Demo" },
  { din: "90000002", name: "Ravi Sample" },
  { din: "90000003", name: "Neel Mock" },
];
export const companies = [
  { cin: "DEMO-C001", name: "Sahyadri Demo Industries Limited", city: "Pune", inc: "2009-04-12", paid: 42, auth: 60,
    dins: ["90000001", "90000002"], fin: [[2022,310,120],[2023,365,141],[2024,402,165],[2025,455,198],[2026,498,231]],
    charges: [["Demo Bank",25,"Open"],["Sample Finance",12,"Satisfied"],["Mock Credit",40,"Open"]] },
  { cin: "DEMO-C002", name: "Godavari Sample Tech Private Limited", city: "Nashik", inc: "2018-09-03", paid: 2, auth: 5,
    dins: ["90000002", "90000003"], fin: [[2022,8,3],[2023,14,4],[2024,22,7],[2025,19,6],[2026,31,11]],
    charges: [["Demo Bank",3,"Satisfied"]] },
] as const;
export type Company = (typeof companies)[number];
