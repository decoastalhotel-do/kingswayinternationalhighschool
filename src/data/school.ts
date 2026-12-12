export const school = {
  name: "Kingsway International High Schools",
  shortName: "Kingsway",
  motto: "Creating A Brighter Future",
  levels: ["Creche", "Pre-Nursery", "Nursery", "Basic 1–5", "JSS 1–3", "SSS 1–3"],
  exams: ["WAEC", "NECO", "BECE", "PRQT"],
  address:
    "No. 1 Kingsway School Lane, 8/4 FUPRE, Ugbomro-Effurun, Uvwie LGA, Delta State, Nigeria",
  addressShort: "Ugbomro-Effurun, Delta State",
  phoneDisplay: "0904 945 4911",
  phoneHref: "tel:+2349049454911",
  whatsapp: "https://wa.me/2349049454911",
  email: "kingswayhighschoolugbomro@gmail.com",
  emailHref: "mailto:kingswayhighschoolugbomro@gmail.com",
  mapsEmbed:
    "https://www.google.com/maps?q=Federal+University+of+Petroleum+Resources+FUPRE+Ugbomro+Effurun+Delta+State+Nigeria&output=embed",
} as const;

export const announcements: string[] = [
  "Admissions are now open — Creche to SSS 3",
  "Summer School & Preparatory Classes run 9AM – 1PM, with free computer training",
  "Exam centre for WAEC, NECO, BECE and PRQT",
  "Certified, caring educators in a safe, supervised campus",
  "Register now for Summer School: Pre-Nursery through SSS 1–3",
  "Kingsway International High Schools — Creating A Brighter Future",
];

export type SchoolImage = {
  src: string;
  alt: string;
  category: "Campus" | "Classroom" | "Science" | "Students" | "Posters & Brand";
};

const img = (file: string) => `/images/${file}`;

export const images: SchoolImage[] = [
  { src: img("file_0000000010848210a1211e48e604ca9d.png"), alt: "Bright school corridor with yellow walls and blue windows", category: "Campus" },
  { src: img("file_00000000ce9c81f499aa040c9c033b8f.png"), alt: "Yellow school building exterior with blue windows and plants", category: "Campus" },
  { src: img("file_00000000c2d482109cb451a2b612fd67.png"), alt: "School courtyard with orange building, blue roof and a tree", category: "Campus" },
  { src: img("file_00000000b76482108fcf6e73cfe79a34.png"), alt: "Students proudly holding Champion prints on campus", category: "Students" },
  { src: img("file_00000000e70c81f480321b6184b69d57.png"), alt: "Group photo of students with their teacher", category: "Students" },
  { src: img("file_00000000b06481f49277421d9dc6e97e.png"), alt: "Students writing in an examination classroom", category: "Classroom" },
  { src: img("file_00000000ae8c821097c3d5402c7e337b.png"), alt: "Students in white coats carrying out a titration in the science laboratory", category: "Science" },
  { src: img("file_00000000e5d081f483614d8ab6dfdc1f.png"), alt: "Yellow campus building exterior with a blue roof", category: "Campus" },
  { src: img("file_0000000096888210926437a8488e6f6b.png"), alt: "Computer laboratory with rows of laptops", category: "Classroom" },
  { src: img("file_00000000d3e08246a9f31c03a0b45a27.png"), alt: "Kingsway International High Schools logo — blue and gold shield with a graduation cap", category: "Posters & Brand" },
  { src: img("file_00000000eda88210868735de90ec81af.png"), alt: "Kingsway admissions poster", category: "Posters & Brand" },
  { src: img("file_00000000fa1882109bce92ade75c6426.png"), alt: "Younger pupils learning in a bright pink classroom", category: "Classroom" },
  { src: img("file_00000000e76c81f49c401ba197d6967b.png"), alt: "Science laboratory with anatomy posters, skeleton model and the words Science Builds A Better Tomorrow", category: "Science" },
  { src: img("file_0000000034a881f4ba8c6fc75782dc32.png"), alt: "Students in the examination hall supervised by a teacher", category: "Classroom" },
  { src: img("file_000000004fc4820ab81ce31f109f124c.png"), alt: "Close-up of students performing a titration experiment in the laboratory", category: "Science" },
  { src: img("file_00000000151c82109fcfb28db576b9cd.png"), alt: "Yellow and blue school building with balconies", category: "Campus" },
  { src: img("file_0000000046f08210990ea401eee8ac9f.png"), alt: "Two-storey beige school building with a blue roof around a courtyard tree", category: "Campus" },
  { src: img("file_0000000037548243b7aaf5aba1ae818c.png"), alt: "School entrance gate opening onto the yellow campus buildings", category: "Campus" },
  { src: img("file_0000000063a4820cb748c2f8241f46fd.png"), alt: "Kingsway Summer School and Preparatory Classes poster — free computer training, 9AM to 1PM", category: "Posters & Brand" },
  { src: img("file_00000000372881f4b7b57be3fcc796ca.png"), alt: "Well-equipped science laboratory with benches, glassware and ceiling fans", category: "Science" },
  { src: img("file_00000000527481f4bb71f442247cc629.png"), alt: "Nursery pupils in blue plaid uniform lining up outside the school", category: "Students" },
  { src: img("file_00000000786c81f48d043e06cbcdc852.png"), alt: "Paved campus courtyard surrounded by peach-coloured school buildings", category: "Campus" },
  { src: img("file_0000000081988210bf679fad5cc3db4a.png"), alt: "Two-storey peach building with balconies overlooking a grassy courtyard", category: "Campus" },
  { src: img("file_0000000090e082108e766e6b1f71f028.png"), alt: "Children in blue sports kit holding Champion prints in front of the school building", category: "Students" },
];

export const byFile = (file: string) => images.find((i) => i.src.includes(file)) ?? images[0];

export const logoImage = "/images/file_00000000d3e08246a9f31c03a0b45a27.png";
export const admissionPoster = "/images/file_00000000eda88210868735de90ec81af.png";
export const summerPoster = "/images/file_0000000063a4820cb748c2f8241f46fd.png";
