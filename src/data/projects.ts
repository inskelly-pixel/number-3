import { Project } from "@/types/project";

export interface Projectsko {
  id: string | number;
  title: string;
  year: number;
  script: string;
  script2: string;
  number?: string;
  category?: string;
  description?: string;
  description2?: string;
  description3: string;
  description4: string;
  description5: string;
   // 각 이미지별 텍스트 세트를 배열로
  textSets?: {
    title?: string;         // 텍스트 상단 제목
    texts?: string[];       // 본문 텍스트 여러 줄 가능
    position?: { top: string; left: string }; // 위치
    color: string;
    width: string
  }[];
  images: string[];
  icons: string[];
  position?: { top: number; left: number };
}

export const projects = [
  { id: 1,
    number: "1",
    title: "The Ant", 
    year: 2024, position: { top: 20, left: 70 }, 
    script: "",
    script2: "Collaboration project / Designer",
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763002561/Binzip_w6jf3z.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763002650/Binzip2_crwso1.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763002719/Binzip3_celr93.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763002857/Binzip_n8ubvt.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763004499/Binzip5_zboxom.png"], 
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    category: "Flim Promotion Design", 
    description: "I led the film design for the short film Empty House, creating promotional content, posters, and merchandise. To convey the film’s unique sense of solitude and dreamlike atmosphere, I developed a visual poster concept using unique materials.", 
    description2: "I also designed promotional content aligned with the Tumblbug fundraising and marketing strategy, achieving 107% of the funding goal. Following the campaign, the film secured a screening opportunity at a cinema near Haknyeoul in Seoul.",
    textSets: [
    {
      title: "Promotion Design",
      texts: [
        "To capture the film’s vintage yet fantastical mood, I illustrated a bookshelf-shaped house on jangji paper using colored pencils, aiming to express the film’s themes and narrative in a rich and imaginative way.", 
        ""
      ],
      position: { top: "54.5%", left: "55%" },
      color: "#E6E6E6",
      width: "500px" // ✅ 여기에 색상 지정
    },
    {
      title: "",
      texts: ["", ""],
       position: { top: "22.5%", left: "8%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "43%", left: "8%" },
      color: "#D5D5D5", // ✅ 여기에 색상 지정
      width: ""

    },
    {
      title: "Flim Merchandise",
      texts: ["I planned and produced promotional merchandise based on the film’s identity and key visual. Inspired by the film’s narrative and vintage props, I designed a Zippo-style lighter, leather keyring, and postcard set, along with Tumblbug promotional content that reflected the film’s message. This merchandise and campaign helped us successfully reach the funding goal on Tumblbug.", ""],
      position: { top: "63%", left: "6%" },
      color: "#E6E6E6",
      width: "500px"
    },
  ], 
  },

     { id: 2,
    number: "2",
    title: "The Flicker", 
    year: 2024, position: { top: 20, left: 70 }, 
    script: "",
    script2: "Collaboration project / Designer",
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763289146/flicker1_khedwh.png","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763289157/flicker2_xv1jtf.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763019087/flicker3_n6ehn2.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763119707/theflicker4_mx1q9c.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763119834/theflicker6_hpuiji.svg"], 
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    category: "Flim Promotion Design", 
    description: "I was responsible for the poster and title design for the short film The Flicker, and I also joined the art team to design the film’s set. Throughout the process, I collaborated with the directing team to establish", 
    description2: "and refine the overall visual concept and direction of the film. By sharply interpreting the film’s narrative and core themes—centered on social issues—I aimed to convey the work’s intense and impactful atmosphere through its visual language.",
     textSets: [
    {
      title: "Flim Design",
      texts: [
        "I centered the visual concept on the “tally light,” a key symbolic element in the film’s narrative, establishing a red-toned direction to emphasize tension and instability. To further express the light’s unstable state, I designed the main title with sharp, fragmented strokes.", 
        ""
      ],
      position: { top: "22%", left: "8%" },
      color: "#E6E6E6",
      width: "500px" // ✅ 여기에 색상 지정
    },
    {
      title: "",
      texts: ["", ""],
       position: { top: "22.5%", left: "8%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "43%", left: "8%" },
      color: "#D5D5D5", // ✅ 여기에 색상 지정
      width: ""

    },
    {
      title: "Set Design",
      texts: ["I worked with on-set sets and props in the art team, designing visual concepts from a directing perspective. Through balancing and contrasting elements in real spaces, I developed practical skills in spatial direction and visual composition, and learned how even small details play a significant role in a scene.", ""],
      position: { top: "66%", left: "8%" },
      color: "#E6E6E6",
      width: "500px"
    },
  ], 
  },

     { id: 3, 
    number: "3", 
    title: "Long-Talk Film Festival", 
    year: 2024, position: { top: 10, left: 32 }, 
    script2: "Design team collaboration / Held at KT&G Sangsangmadang, Hongdae",
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534542/longtalk1_tppgtc.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534738/longtalk2_nkqvfj.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534653/longtalk3_g0l978.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534666/longtalk4_am1gmk.png","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534675/longtalk5_lis4rl.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534682/longtalk6_m3nupy.png"],
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"],
    category: "Flim Festival BI/BX",
    description: "The Long Talk Film Festival begins with the idea of uncovering the unseen side of modern society — a world where even long messages are reduced to three lines and two-hour stories are edited down to thirteen minutes.", 
    description2: "Going beyond disconnection, the festival aims to gather the unspoken words of reality and share them through the language of film. Inspired by the concept of a relay novel, it presents creative works that explore various social issues from multiple perspectives.",
    textSets: [
    {
      title: "Identity Design",
      texts: [
        "Although each program in the film festival tells a different story, they all come together to form one collective narrative that connects society. Based on this idea, I developed the festival’s branding concept using the motif of a puzzle. Four puzzle-shaped symbols with soft, rounded forms were designed to represent the four sections — beginning, conflict, climax, and resolution.", 
        ""
      ],
      position: { top: "11.5%", left: "8%" },
      color: "#606060",
      width: "500px" // ✅ 여기에 색상 지정
    },
    {
      title: "Motion Graphic",
      texts: ["I designed motion graphics for four programs using a puzzle symbol as the key motif. Created for the program’s opening screens, each motion graphic incorporates puzzle elements that represent the unique identity of each section.", ""],
      position: { top: "22.5%", left: "8%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "43%", left: "8%" },
      color: "#D5D5D5" // ✅ 여기에 색상 지정

    },
    {
      title: "Program Book",
      texts: ["It is the program book to be distributed at the screening venues. It includes the festival’s curatorial intent and introductions to each program, detailing the screening plans and film descriptions by section. To help readers easily understand the festival’s structure and program concepts, each section was designed with a distinct color scheme corresponding to its theme.", ""],
      position: { top: "74%", left: "8%" },
      color: "#606060",
      width: "500px" // ✅ 여기에 색상 지정

    },
  ],
  },

 { id: 4, 
    number: "4", 
    title: "Overlock", 
    year: 2024, position: { top: 10, left: 32 }, 
    script2: "Spatial design collaboration / Selected Work (19th Next-Gen Cultural Space Competition), 2024 Ewha Spotlight Award",
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535334/overlock1_dgz3ex.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535336/overlock2_dwqxd6.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535338/overlock3_sntu0c.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535341/overlock4_ec5ys0.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535347/overlock5_fi13vh.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535773/overlock0_c4g89k.png"],
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    category: "Sewing & Cultural Complex Brand BI/BX",
    description: "“Overlock” refers to a seam, symbolizing a repair-focused cultural complex brand that connects the beauty of the past. The brand’s philosophy centers on layering stories to preserve", 
    description2: "bygone beauty while creating something new. I developed the brand identity and design system for the Overlock cultural complex, reflecting this philosophy.",
    textSets: [
    {
      title: "Creative Workshop",
      texts: [
        "The creative workshop is a space that offers repair technique workshops in collaboration with local repair experts. I designed promotional content and merchandise that incorporate various workshop concepts centered on the theme of repair, along with the brand’s key graphic element — the stitch pattern.", 
        ""
      ],
      position: { top: "39.5%", left: "55%" },
      color: "#606060",
       width: "500px"
    },
    {
      title: "Merch Shop & Cafe",
      texts: ["The Overlock merch shop, located alongside the Overlock café, offers a space where visitors can explore a variety of repair materials. Using the brand’s key graphics, I designed repair-themed merchandise and café packaging, and created an application to promote the space and its offerings.", ""],
      position: { top: "64.5%", left: "55%" },
      color: "#606060",
      width: "500px"
    },
    {
      title: "Awarded at the Ewha <Spotlight This Work> 2024",
      texts: ["Following this project, it was recognized as an outstanding work in the <Spotlight on This Artwork> program at Ewha Womans University, showcased on campus, and awarded a scholarship. Through close collaboration and dedication from a spatial-design–focused team member, the project achieved a meaningful outcome in spatial branding.", ""],
      position: { top: "89.8%", left: "8%" },
      color: "#606060",
      width: "500px"

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "72%", left: "55%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
  ],
  },

   { id: 5, 
    number: "5", 
    title: "Prova", 
    year: 2025, position: { top: 10, left: 32 }, 
    script2: "Personal project",
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762527533/prova0_ftiknv.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762527543/prova1_f3xipb.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762528692/prova2_jmgzfk.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762528944/prova3_rpjpeg.png","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529063/prova4_tjnuoq.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529068/prova5_qtuunk.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529076/prova6_ce1hk9.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529085/prova7_denwfk.svg"],
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    category: "Production Brand BI/BX",
    description: "Prova is a brand that combines production (film and video production) with nova (meaning “new”), providing a comprehensive solution for film and video creation. Through firsthand experience working on film sets, I identified", 
    description2: "customers’ pain points and developed an integrated system that manages all on-site assets — from production crews and equipment to props and locations — within a single platform rather than a fragmented one.",
    textSets: [
    {
      title: "Prova BI",
      texts: [
        "It is logo variations and key graphics that embody the brand’s role in supporting on-set production, with potential applications in an app interface. Inspired by the focus mark used to center a camera’s frame, the design conveys the brand’s five core values: efficiency, curation, collaboration, consistency, and accessibility.", 
        ""
      ],
      position: { top: "14%", left: "55%"},
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "Prova Website",
      texts: ["It is a website that allows users to rent filming equipment and props, as well as book transportation services needed for production. The site provides real-time information on rental availability and inventory, along with detailed descriptions of each type of equipment and its features, making it easy for first-time users to navigate and rent without difficulty.", ""],
      position: { top: "45%", left: "10%" },
      color: "#D5D5D5",
      width: "500px"

    },
    {
      title: "Prova Application",
      texts: ["It is an application tailored for dynamic filming environments. Using key graphics, I developed promotional content for crews and equipment that conveys the brand’s identity, creating a concept that allows users to experience the brand’s extended ecosystem.", ""],
      position: { top: "56.5%", left: "10%" },
      color: "#D5D5D5", // ✅ 여기에 색상 지정
      width: "500px" // ✅ 여기에 색상 지정

    },
    {
      title: "",
      texts: ["Specifically, the brand’s products—including filming equipment, cards, transport trucks, and SNS content—were used as the basis for designing the brand’s application system. By applying the brand’s key graphics at various scales, the design aims to communicate a flexible and scalable brand concept.", ""],
      position: { top: "74%", left: "55%" },
      color: "#606060",
      width: "500px"

    },
  ],
},
  { id: 6, 
    number: "6", 
    title: "Lumi", 
    year: 2024, position: { top: 10, left: 32 },
    script2: "Personal project",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"],  
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762530697/Frame_106_r3gx4o.svg"],
    category: "UXUI Design",
    description: "Lumi is a slow social application designed to help users record and recognize sensory distance in their daily lives. Unlike social media platforms that emphasize physical proximity or fast-paced connections, Lumi aims to foster more sustainable relationships. By recording emotional and sensory interactions beyond physical distance,", 
    description2: "users can better perceive the depth of their connections. Lumi provides an environment that encourages users to focus on the relationships that truly matter — whether in love, work, or everyday life. The project focused on designing essential features through service planning, PDI user research, and concept implementation.",
     textSets: [
    {
      title: "Background",
      texts: [
        "The concept of Lumi originated from anthropologist Edward T. Hall’s idea that space is not merely a physical realm, but a landscape that embodies human relationships and emotions. Inspired by Hall’s observation that people perceive one another differently depending on interpersonal distance, the project began with the question: What if we could create an application that helps users recognize not just physical distance, but also the subjective and sensory distances between individuals?", 
        ""
      ],
      position: { top: "10%", left: "8%" },
      color: "#FFFFFF", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "Service BI/BX",
      texts: ["The name “Lumi” was chosen to evoke the feeling of a familiar friend who is always by your side. The main symbol of the service combines the concept of “light,” which spatially defines and connects people, with a balloon icon to create a sense of warmth and approachability. Using primary colors and geometric forms, the design intuitively represents the element of light.", ""],
      position: { top: "56.5%", left: "55%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "40%", left: "8%" },
      color: "#D5D5D5" // ✅ 여기에 색상 지정

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "38%", left: "55%" },
      color: "#606060" // ✅ 여기에 색상 지정

    },
  ],
  },

 { id: 7, 
    number: "7", 
    title: "Typemoji", 
    year: 2025, position: { top: 10, left: 32 }, 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762530678/frame39_apw3vi.svg"],
    script2: "Personal project",
    category: "Graphic Design",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    description: "Emojis, often called the 'hieroglyphs of the 21st century,' convey emotions and symbols in an intuitive and rich way that plain text often cannot. This project involved designing emojis that reflect the form and characteristics of their corresponding", 
    description2: "typeface, ensuring they can be used widely and consistently alongside text. I subsequently designed a poster, a guidebook, and an application for these Type Emojis.",
   // 이미지 1장에 대한 텍스트 세트 배열
  textSets: [
    {
      title: "Typemoji Guidebook",
      texts: [
        "This is a guidebook that introduces the concept, design process, and usage of type emojis — emojis that are always connected to text. The guide consists of five volumes, each dedicated to a different font, all following the same structure. It aims to help users effectively utilize type emojis in their work.",
        ""
      ],
      position: { top: "25%", left: "10%" }, // 반응형 가능하게 % 사용
      color: "#CCCCCC",
      width: "500px"

    },
    {
      title: "Typemoji NFC Tag",
      texts: ["An NFC tag is attached to the top left corner of the guidebook, allowing users to access a website where they can test different types of emojis and download them by simply tapping their mobile device. Along with the guidebook, an interactive environment was created where users can try out the emojis with text in a chat interface.", ""],
      position: { top: "59%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"

    },
    {
      title: "Typemoji Website",
      texts: ["I designed a website UI that allows users to test type emojis alongside fonts on PC and download five different type emoji packages. The website was created to provide updates and information about type emojis not only in mobile environments but also on PC.", ""],
      position: { top: "86.5%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "89.5%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"
    },
  ],
  },

  { id: 8,
    number: "8",
    title: "About Beauty", 
    year: 2024, position: { top: 20, left: 70 }, 
    script: "",
    script2: "Personal project / 297x420mm, 120g / One color painting Slik screen",
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762527295/frame33_cwbash.svg"], 
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    category: "Graphic design", 
    description: "Based on the quote by Dutch product designer Bertjan Pot, I created two versions to visualize the raw and timeworn beauty of things — a printed version and one using printmaking techniques.", 
    description2: "Using monotype, a printmaking method that captures objects as they are, I designed posters by pressing discarded items and natural materials directly onto the surface."},

  { id: 9, 
    number: "9", 
    title: "700-08", 
    year: 2024, position: { top: 25, left: 60 },
    script: "/",
    script2: "Personal project / 290x290mm, 200g / One color printing",
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762536373/7001_s661ft.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762536376/7002_jszoap.svg"],
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    category: "Editorial design",
    description: "『700-08』 is a book that analyzes the art book collection of Ewha Womans University’s Central Library from a bibliographic classification perspective. The title refers to the shelf number assigned to art books, focusing particularly on those classified between 700 and 708, where noticeable changes in paper quality and materiality appear. To document the physical", 
    description2: "transformation of aged paper—such as discoloration, wear, and binding marks—I scanned each book spine and reorganized the images according to temporal characteristics to construct a visual stratigraphic structure. This process revealed the visual gap between the material continuity of aging and the momentary nature of digital capture, highlighting the potential of digital tools to reinterpret temporal continuity.",
    textSets: [
    {
      title: "",
      texts: [
        "Like geological layers that record the passage of time, the project visualizes the material transformation of books, expressing both their softness and structural solidity.",
        ""
      ],
      position: { top: "48%", left: "55%" }, // 반응형 가능하게 % 사용
      color: "#606060",
      width: "500px"

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "53%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "76.5%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "89.5%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"
    },
  ],
  },
  
  { id: 10, 
    number: "10", 
    title: "Seoul Distortion", 
    year: 2022, position: { top: 15, left: 30 },
    script: "/",
    script2: "Personal project / MapBox, p5.js / 297x420mm, 150g",
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529729/Frame29_l0fvyj.svg"],
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    category: "Web + Editorial design",
    description: "Among the many streets of Seoul, I selected five areas where specific industries or social phenomena are concentrated, and planned a project to uniquely capture the city’s landscape in 2022. ", 
    description2: "To portray the vivid scenes of each street, I created web-based graphics and designed booklets that showcase the distinctive industrial stories of each district."},

      { id: 11, 
    number: "11", 
    title: "We are Aliens", 
    script2: "Personal project",
    year: 2022, position: { top: 10, left: 32 }, 
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762531168/alien1_t0m001.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762531174/alien2_x6yhpp.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762531185/alien3_xavqbz.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762531371/alien4_fbuja6.png"],
    category: "Graphic Design",
    description: "To express the idea that we, with all our diverse shapes and forms, might be the universe's true strange life forms—perhaps even the real aliens—we created a series of wearable slogans.", 
    description2: "I experimentally conveyed this uncanny experience to people by wearing the slogans and wandering around Olympic Park in Seoul.",
     textSets: [
    {
      title: "",
      texts: [
        "This slogan was inspired by crop circles, which were once believed to be markings created by extraterrestrials. Although later revealed to be uniquely human-made patterns, crop circles remain one of the most ironic examples of misinterpreted phenomena. Based on this case, the project explores how human perception assigns meaning to the unfamiliar and becomes an experiment in self-reflection through the experience of strangeness.", 
        ""
      ],
      position: { top: "27%", left: "55%" },
      color: "#606060",
      width: "500px" // ✅ 여기에 색상 지정
    },
    {
      title: "",
      texts: ["", ""],
      position: { bottom: "72%", left: "8%" },
      color: "#606060" // ✅ 여기에 색상 지정

    },
    {
      title: "",
      texts: ["", ""],
      position: { bottom: "40%", left: "8%" },
      color: "#D5D5D5" // ✅ 여기에 색상 지정

    },
    {
      title: "",
      texts: ["In practice, slogans were worn during experiments in public spaces, and filming was conducted while walking around. The work aimed to reveal human interaction, whether by quietly sitting and engaging with people indirectly or by moving through the space and encountering strangers.", ""],
      position: { top: "57%", left: "55%" },
      color: "#606060",
      width: "500px"

    },
  ],
  },
    
  { id: 12, 
    number: "12", 
    title: "A Choir of Monologues", 
    year: 2024, position: { top: 10, left: 32 }, 
    script2: "Personal project / 4:23 / Adobe Ae",
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762527267/Rectangle_tb1lbk.svg"],
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    category: "Video design",
    description: "When countless voices overlap and gather, they grow large enough to form a single space. Sound, in this way, carries the qualities of resonance and movement. ", 
    description2: "To express this movement of sound, I layered whispering noises to create an audio composition and visualized it through motion graphics.",
    description3: "dkdk"
  },
];

export const projectsKo: Projectsko[] = [
  {
    id: "1",
    number: "1",
    title: "빈 집",
    year: 2024,
    script: "",
    script2: "협업 프로젝트 / 디자인 담당",
    category: "영화 홍보 콘텐츠 디자인",
    description3: "단편 영화 <빈 집>에서 영화 디자인을 맡아 홍보 콘텐츠, 포스터, 굿즈를 디자인했습니다. 영화 특유의 고독하고 환상적인 분위기를 전달하기 위해 독특한 소재를 활용한 시각적 포스터 컨셉을 시도했습니다.",
    description4: "또한 텀블벅 후원 및 홍보 전략에 맞춘 콘텐츠 디자인을 진행하여 목표 대비 107%의 후원금을 달성하였고, 이후 서울 학여울 인근 영화관에서 상영 기회를 얻었습니다.",
    description5: "한글",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763002561/Binzip_w6jf3z.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763002650/Binzip2_crwso1.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763002719/Binzip3_celr93.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763002857/Binzip_n8ubvt.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763004499/Binzip5_zboxom.png"],
        textSets: [
    {
      title: "Promotion Design",
      texts: [
        "빈티지하면서도 환상적인 요소가 있는 영화의 무드를 살리기 위해 장지 위에 색연필로 책장 형태의 집 그림을 그려 영화의 소재와 이야기를 다채롭게 표현하려고 하였습니다.", 
        ""
      ],
      position: { top: "54.5%", left: "55%" },
      color: "#E6E6E6",
      width: "500px" // ✅ 여기에 색상 지정
    },
    {
      title: "",
      texts: ["", ""],
       position: { top: "22.5%", left: "8%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "43%", left: "8%" },
      color: "#D5D5D5", // ✅ 여기에 색상 지정
      width: ""

    },
    {
      title: "Film Merchandise",
      texts: ["영화의 아이덴티티와 키 비주얼을 기반으로 홍보 굿즈를 기획·제작했습니다. 영화의 서사와 빈티지 소품을 모티프로 지포 라이터, 가죽 키링, 엽서 카드를 디자인하고, 영화의 메시지를 담은 텀블벅 홍보 콘텐츠를 제작했습니다. 이를 통해 텀블벅에서 목표 후원금을 성공적으로 달성했습니다.", ""],
      position: { top: "63%", left: "6%" },
      color: "#E6E6E6",
      width: "500px"
    },
  ], 
  },
   {
    id: "2",
    number: "2",
    title: "껌벅",
    year: 2024,
    script: "",
    script2: "협업 프로젝트 / 디자인 담당",
    category: "그래픽 디자인",
    description3: "단편영화 <껌벅(The Flicker)>에서 포스터와 타이틀 디자인을 맡고, 미술팀으로 참여해 영화의 세트 디자인을 진행했습니다. 이 과정에서 연출팀과 함께 영화의 전체적인 시각적 컨셉과 방향성을 조율하고 기획하였습니다.",
    description4: "사회적 문제의식을 다룬 영화의 서사와 핵심 콘셉트를 시각적으로 날카롭게 해석하여 작품의 강렬한 분위기를 전달하고자 했습니다.",
    description5: "한글",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763289146/flicker1_khedwh.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763289157/flicker2_xv1jtf.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763019087/flicker3_n6ehn2.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763119707/theflicker4_mx1q9c.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1763119834/theflicker6_hpuiji.svg"],
       textSets: [
    {
      title: "Flim Design",
      texts: [
        "영화의 서사에서 핵심 상징 요소로 등장하는 ‘탈리 라이트’를 주요 시각 컨셉으로 두어, 긴장감과 위태로움을 강조하는 붉은 톤의 방향성을 설정했습니다. 또한 빛의 불안정한 상태를 표현하기 위해 날카롭고 끊기는 듯한 획을 적용해 타이틀을 디자인했습니다.", 
        ""
      ],
      position: { top: "22%", left: "8%" },
      color: "#E6E6E6",
      width: "500px" // ✅ 여기에 색상 지정
    },
    {
      title: "",
      texts: ["", ""],
       position: { top: "22.5%", left: "8%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "43%", left: "8%" },
      color: "#D5D5D5", // ✅ 여기에 색상 지정
      width: ""

    },
    {
      title: "Set Design",
      texts: ["미술팀에서는 현장에서 필요한 세트와 소품을 직접 다루며, 연출적 관점에서 요구되는 시각적 콘셉트를 설계했습니다. 실제 공간을 기반으로 균형과 대비를 조율하는 과정을 통해 공간 연출과 시각적 디렉션에 대한 실질적인 역량을 쌓았고, 작은 시각적 요소도 장면 전체에서 입체적으로 중요한 역할을 한다는 점을 깨달았습니다.", ""],
      position: { top: "66%", left: "8%" },
      color: "#E6E6E6",
      width: "500px"
    },
  ], 
  },
    {
    id: "3",
    number: "3",
    title: "제 1회 롱톡 영화제",
    year: 2024,
    script: "",
    script2: "디자인팀 협업 / 홍대 KT&G 상상마당에서 개최",
    category: "소통영화제 BX/BI",
    description3: "홍대 상상마당에서 개최된 소통영화제 롱톡은 긴 글은 세줄로 줄이고, 또 2시간을 편집해 13분으로 재생하는 것이 미학이 된 현대 사회의 이면을 발견하는 것에서부터 출발하였습니다. 단절을 넘어서 현실에서 꺼내지 못한 말들을 모아 영화의 방식으로 함께 이야기하고자 개최되었습니다.",
    description4: "소통영화제에서 디자인팀장을 맡아 영화제 아이덴티티 디자인을 담당하였고, 영화제의 릴레이소설을 모티브로 하여 모션, GV 화면에 적용할 작업을 진행하였습니다. 디자인은 다양한 팀원들과의 협업 가운데 일관된 작업 방식이 중요하다는 것을 알게 되었던 프로젝트였습니다.",
    description5: "",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534542/longtalk1_tppgtc.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534738/longtalk2_nkqvfj.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534653/longtalk3_g0l978.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534666/longtalk4_am1gmk.png","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534675/longtalk5_lis4rl.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762534682/longtalk6_m3nupy.png"],
        textSets: [
    {
      title: "Identity Design",
      texts: [
        "각 영화제 프로그램은 서로 다른 내용을 가지고 있지만 결국 사회를 연결하는 하나의 이야기를 하고 있다는 점에서 퍼즐을 모티브로 영화제 브랜딩 컨셉을 기획하였습니다. 유연하며 둥근 형태를 가진 퍼즐으로 발단, 위기, 절정, 결말 총 4가지 섹션에 맞는 4가지 종류의 심볼을 디자인하였습니다.", 
        ""
      ],
      position: { top: "11.5%", left: "8%" },
      color: "#606060",
      width: "500px" // ✅ 여기에 색상 지정
    },
    {
      title: "Motion Graphic",
      texts: ["퍼즐 심볼을 활용하여 4가지 프로그램에 맞는 모션 그래픽을 디자인하였습니다. 프로그램 오픈닝 스크린에 사용될 그래픽으로 각 섹션의 아이덴티티를 상징하는 퍼즐을 사용하여 모션 그래픽 패턴을 디자인하였습니다.", ""],
       position: { top: "22.5%", left: "8%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "43%", left: "8%" },
      color: "#D5D5D5", // ✅ 여기에 색상 지정
      width: ""

    },
    {
      title: "Program Book",
      texts: ["상영관 현장에서 배포할 프로그램북을 디자인하였습니다. 영화제 기획 의도와 각각의 프로그램에 대한 소개를 담은 프로그램북이며 영화제 상영 기획과 각 섹션별 영화 소개에 대한 내용을 담고 있습니다. 영화제 기획 및 프로그램 컨셉에 대해서 이해하기 쉽도록 각 섹션별 순서에 맞는 색감을 적용하여 책을 제작하였습니다.", ""],
      position: { top: "74%", left: "8%" },
      color: "#606060",
      width: "500px"
    },
  ],
  },
     {
    id: "4",
    number: "4",
    title: "오버로크",
    year: 2024,
    script: "",
    script2: "2인 팀 협업 / 제19회 한국문화공간건축협회 차세대 문화공간 공모전 입선 수상, 이화여자대학교 <이 작품을 주목해라> 2024 수상",
    category: "수선복합문화공간 브랜드 BX/BI",
    description3: "Overlock는 이음새를 뜻하는 단어로, 옛것의 아름다움을 잇는 수선 복합문화공간 브랜드입니다. 상권 위축으로 인해 사라진 이화여대길의 수선골목을 회복하고, 수선의 가치를 전달할 수 있는 복합문화공간을 기획하였습니다. 지나간 아름다움을 보존하며 새로움을 창조하는 브랜드의 철학을",
    description4: "설계하였고, 복합문화공간의 브랜드 아이덴티티 및 디자인 시스템을 개발하였습니다. 이 프로젝트는 실제 이화여대길의 유휴공간을 기반으로 기획되어 공간 디자인을 함께 설계하였고, 이화여대에서 우수 작품으로 선정되어 전시를 하게 되었습니다. ",
    description5: "",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535334/overlock1_dgz3ex.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535336/overlock2_dwqxd6.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535338/overlock3_sntu0c.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535341/overlock4_ec5ys0.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535347/overlock5_fi13vh.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762535773/overlock0_c4g89k.png"],
        textSets: [
    {
      title: "Creative Workshop",
      texts: [
        "크레이티브 워크샵은 지역 수선 전문가들과 함께 수선 기법에 대한 워크샵을 제공하는 공간입니다. 수선을 주제로 한 워크샵의 다양한 컨셉과 브랜드의 키 그래픽인 스티치 패턴을 담아 사이니지, 홍보 콘텐츠와 굿즈를 디자인하였습니다.", 
        ""
      ],
      position: { top: "39.5%", left: "55%" },
      color: "#606060",
      width: "500px"
    },
    {
      title: "Merch Shop & Cafe",
      texts: ["오버로크 머치샵에서는 오버로크 카페와 함께 다양한 수선 자재들을 살펴볼 수 있는 공간입니다. 브랜드의 키 그래픽을 활용하여 수선 자재와 관련된 굿즈와 카페 패키지를 디자인하여 공간을 홍보할 수 있는 어플리케이션을 제작하였습니다.", ""],
      position: { top: "64.5%", left: "55%" },
      color: "#606060",
      width: "500px"

    },
    {
      title: "Awarded at the Ewha <Spotlight Artwork> 2024",
      texts: ["해당 프로젝트는 이후 이화여대에서 <이 작품을 주목해라> 에서 우수 작품으로 선정되어 교내에서 전시를 하고, 장학금을 수여했습니다. 공간 디자인 동기와 깊은 협업과 노력으로 공간 브랜딩에서 뜻깊은 결과를 맺을 수 있었습니다.", ""],
      position: { top: "90%", left: "8%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "72.5%", left: "55%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"

    },
  ],
  },

    {
    id: "5",
    number: "5",
    title: "프로바",
    year: 2025,
    script: "",
    script2: "개인 프로젝트",
    category: "프로덕션 브랜드 BX/BI",
    description3: "Prova는 production(영화 및 영상 제작)과 nova(새로움)을 결합한 이름으로, 영화 및 영상 제작에서 필요한 하나의 솔루션을 제공하는 브랜드입니다. 직접 영화 촬영장에서 일을 해보며 고객들의 페인 포인트를 파악하고",
    description4: "분산된 시스템이 아닌 통합형 솔루션으로 촬영 크루와 장비, 소품, 로이케이션까지 현장의 모든 에셋을 제공합니다. 브랜드 기획부터 아이덴티티의 시각 시스템을 개발하였습니다. ",
    description5: "",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762527533/prova0_ftiknv.png", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762527543/prova1_f3xipb.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762528692/prova2_jmgzfk.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762528944/prova3_rpjpeg.png","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529063/prova4_tjnuoq.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529068/prova5_qtuunk.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529076/prova6_ce1hk9.svg","https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529085/prova7_denwfk.svg"],
        textSets: [
    {
      title: "Prova BI",
      texts: [
        "촬영 현장을 도와주는 브랜드의 기능을 담아 어플리케이션에 응용될 수 있는 로고 바리에이션과 키 그래픽을 디자인하였습니다. 카메라의 화면 중심을 잡는 초점 기호에서 모티프를 얻어 브랜드의 '효율 / 큐레이션 / 협력 / 지속성 / 접근성' 이라는 5가지 핵심 가치를 전달합니다.", 
        ""
      ],
       position: { top: "14.5%", left: "55%"},
       color: "#606060", // ✅ 여기에 색상 지정
       width: "500px"
    },
    {
      title: "Prova Website",
      texts: ["촬영 장비 및 소품 등 촬영에 필요한 물품을 대여하고 운송 서비스를 예약할 수 있는 웹사이트를 디자인하였습니다. 촬영 장비 대여 현황이나 재고를 살펴볼 수 있도록 정보를 제공하고, 장비 종류 및 기능에 대한 상세한 설명을 제공하여 처음 접하는 사람들에게도 어려움 없이 대여할 수 있도록 합니다.", ""],
      position: { top: "45%", left: "10%" },
      color: "#D5D5D5",
      width: "500px"
    },
    {
      title: "Prova Application",
      texts: ["유동적인 촬영 현장에 필요한 어플리케이션을 디자인하였습니다. 키그래픽을 활용하여 브랜드의 아이덴티티를 전달할 수 있는 촬영 크루나 장비 홍보 콘텐츠를 제작하여 브랜드의 확장된 시스템을 경험할 수 있도록 컨셉을 설계하였습니다.", ""],
      position: { top: "56.5%", left: "10%" },
      color: "#D5D5D5", // ✅ 여기에 색상 지정
      width: "500px" // ✅ 여기에 색상 지정

    },
    {
      title: "",
      texts: ["구체적인 브랜드 제품으로는 촬영 장비와 카드, 운송 트럭, SNS 콘텐츠를 기반하여 브랜드의 어플리케이션 시스템을 디자인하였습니다. 브랜드의 키 그래픽을 다양한 스케일에 적용하여 유연하고 확장된 브랜드 컨셉을 전달하고자 했습니다.", ""],
      position: { top: "74.5%", left: "55%" },
      color: "#606060",
      width: "500px"
    },
  ],
  },

   {
    id: "6",
    number: "6",
    title: "루미",
    year: 2024,
    script: "",
    script2: "개인 프로젝트",
    category: "서비스 디자인",
    description3: "루미라는 서비스는 일상 속 감각적 거리를 기록하며 인식할 수 있도록 돕는 슬로우 소셜 어플입니다. SNS처럼 빠른 관계 형성을 강조하는 대신, 루미는 지속 가능한 관계의 형성을 목표로 설계되었습니다. 사용자는 물리적 거리를 넘어 서로 간의 감정적·감각적 상호작용을 기록함으로써",
    description4: "관계의 깊이를 체감할 수 있습니다. 루미는 사랑, 동료, 비즈니스 등 다양한 인간관계 속에서 진정으로 소중한 관계에 집중할 수 있는 환경을 제공합니다. 서비스 기획부터 PDI 사용자 리서치, 컨셉 구현을 중심으로 필요한 기능을 설계하는 것에 집중하여 진행하였습니다.",
    description5: "",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762530697/Frame_106_r3gx4o.svg"],
        textSets: [
    {
      title: "Background",
      texts: [
        "루미라는 서비스는 '공간은 물리적 영역만이 아닌 인간관계와 감정을 담아내는 풍경이다'라는 에드워드 홀 인류학자의 말에서 출발하게 되었습니다. 에드워드 홀이 인간관계의 거리에 따라 서로를 감각적으로 다르게 인식한다는 점을 주목하고 물리적 거리 위주가 아닌 개인간의 주관적, 감각적 거리를 인식할 수 있는 어플을 만들면 어떨까라는 생각에서 서비스를 기획하게 되었습니다.", 
        ""
      ],
      position: { top: "10.5%", left: "8%" },
      color: "#FFFFFF", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "Sevice BI/BX",
      texts: ["늘 곁에 있는 친근한 친구와 같은 이름으로 ‘루미(Lumi)’ 라는 네이밍을 설정하고, 대상을 공간적으로 인지시켜주는 ‘빛’ 과 ‘블룬 아이콘’을 결합하여 서비스의 메인 심볼을 디자인하였습니다. 원색의 컬러와 기하학적 형태를 활용하여 빛의 요소를 직관적으로 나타냅니다.", ""],
      position: { top: "56.5%", left: "55%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "43%", left: "8%" },
      color: "#D5D5D5", // ✅ 여기에 색상 지정
      width: "500px"
    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "40%", left: "55%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: "500px"
    },
  ],
  },

   {
    id: "7",
    number: "7",
    title: "타입 이모지",
    year: 2025,
    script: "",
    script2: "개인 프로젝트",
    category: "그래픽 디자인",
    description3: "21세기 상형문자인 ‘이모지(Emoji)’는 텍스트가 전달하기 어려운 감정이나 기호를 직관적이고 풍부한 방식으로 전달합니다. 해당 프로젝트는 이모지와 글자가 폭넓고 일관성 있게 활용될 수 있도록 글꼴의 형태와 특징을 반영하여 이모지를 디자인했습니다.",
    description4: "산세리프, 세리프, 슬랩세리프, 블랙레터, 지오매트릭 계열 서체 5종을 선정하여 타입 이모지 종류에 따른 소개하는 포스터 20종과 이모지를 어플을 통해 테스트를 해볼 수 있는 가이드북과 어플리케이션을 제작하였습니다.",
    description5: "",
    textSets: [
    {
      title: "Typemoji Guidebook",
      texts: [
        "글자와 언제나 함께하는 타입이모지에 대한 기획 배경부터 디자인 프로세스 및 사용 방법에 대한 정보를 담은 가이드 북입니다. 각각의 서체별 타입이모지에 대해 5권으로 이루어져 있으며 모두 동일한 목차로 구성됩니다. 사용자가 이모지를 활용하는 데에 도움을 줄 수 있도록 합니다. ", 
        ""
      ],
      position: { top: "25%", left: "10%" }, // 반응형 가능하게 % 사용
      color: "#CCCCCC",
      width: "500px"
    },
    {
      title: "Typemoji App",
      texts: ["가이드 북 좌측 상단에 NFC 태그를 달아 모바일 기기를 가까이 댔을 때 이모지를 종류별로 테스트해볼 수 있고, 다운로드를 받을 수 있는 사이트를 제공합니다. 가이드 북과 함께 이모지를 대화 창에서 텍스트와 함께 테스트해볼 수 있는 환경을 만들었습니다.", ""],
     position: { top: "59.5%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"

    },
    {
      title: "Typemoji Website",
      texts: ["PC에서 서체와 함께 타입이모지를 테스트해보며 5종의 타입이모지 패키지를 다운받을 수 있는 웹사이트의 UI를 제작했습니다. 모바일 환경 뿐만 아니라 PC 환경에서 타입 이모지에 대한 업데이트를 확인할 수 있도록 관련 웹사이트를 디자인했습니다.", ""],
      position: { top: "87%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"

    },
    {
      title: "",
      texts: ["", ""],
       position: { top: "89.8%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"

    },
  ],
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762530678/frame39_apw3vi.svg"]
  },

    {
    id: "8",
    number: "8",
    title: "아름다움에 대하여",
    year: 2024,
    script: "",
    script2: "개인 프로젝트 / 297x420mm, 120g 1도 인쇄와 실크스크린",
    category: "그래픽 디자인",
    description3: "네덜란드 제품 디자이너, 베르트얀 핏의 아름다움에 대한 명언을 바탕으로 오래된 것들과 날 것의 아름다움을 시각화하기 위해 출력물 버전과 판화 기법을 활용한 버전, 2가지를 제작하였습니다.",
    description4: "사물을 있는 그대로 찍어내는 판화 기법인 ‘모노타입(Monotype)’을 활용하여 버려진 물건과 자연물을 찍어서 포스터를 디자인했습니다.",
    description5: "한글",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], // 상단 아이콘
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762527295/frame33_cwbash.svg"],
  
  },

    {
    id: "9",
    number: "9",
    title: "700-08",
    year: 2024,
    script: "",
    script2: "개인 프로젝트 / 290x290mm, 200g 1도 인쇄",
    category: "편집 디자인",
    description3: "『700-08』은 이화여자대학교의 중앙도서관 예술 서적을 층서학적인 관점에서 분석하는 책입니다. 해당 제목은 예술 서적의 서고 번호를 가리키며 비교적 책 종이의 변화가 뚜렷하게 나타난 700번부터 08번까지의 책들을 중점적으로 다루었습니다. 오래된 종이의 물리적 변형(변색, 마모, 제본",
    description4: "흔적)을 수집하기 위해 책배 단위로 스캔을 수행했습니다. 이를 다시 시간성 단위로 재정렬하여 시각 지층 구조를 만들었고, 물성의 연속성과 스캐닝의 순간성 사이의 시차가 시각적으로 드러남을 확인했습니다. 이를 통해 디지털 도구가 시간적 연속성을 재해석할 수 있다는 가능성을 탐구했습니다.",
    description5: "한글",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762536373/7001_s661ft.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762536376/7002_jszoap.svg"],
    textSets: [
    {
      title: "",
      texts: [
        "지층이 시간의 흐름을 기록하듯, 이 프로젝트는 책의 물질적 변화를 시각화하여, 책의 부드러움과 견고함을 동시에 표현합니다. 제작년도가 오래된 순서를 기반으로 중앙도서관의 100권이 넘는 책의 구조와 층위를 분석하여 시각화하였습니다. ",
        ""
      ],
      position: { top: "48%", left: "55%" }, // 반응형 가능하게 % 사용
      color: "#606060",
      width: "500px"

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "53%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "76.5%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "89.5%", left: "10%" },
      color: "#CCCCCC",
      width: "500px"
    },
  ],  
  },

    {
    id: "10",
    number: "10",
    title: "서울왜곡",
    year: 2022,
    script: "",
    script2: "개인 프로젝트 / MapBox, p5.js / 297x420mm, 150g",
    category: "웹 + 편집 디자인",
    description3: "서울의 수많은 거리 중, 특정 산업이나 사회적 현상이 밀집된 5곳을 선정하여 2022년 서울의 특유한 모습을 담아내는 프로젝트를 기획했습니다. 거리마다 독특한 풍경을 생생하게 담아내기 위해 맵박스(Mapbox)를 활용하여 실제 지도 데이터를 활용하여 웹 그래픽을 제작하였습니다.",
    description4: "그리고 이에 대해 정확한 정보를 제공하기 위해 각 지역에서 발생된 특정 사회 문화적 현상에 대한 설명과 현상이 포화된 이유, 그로 인해 만들어진 특색있는 모습을 담은 책자를 디자인하였습니다.",
    description5: "과도하게 포화된 서울의 각 지역을 왜곡된 형태로 재해석하여 시각화한 웹 페이지입니다. 실제 각 지역을 답사하며 특징적인 모습을 분석하고, 이를 바탕으로 대표 키워드 3가지를 도출하여 표현했습니다. 콜라쥬의 방식을 통해 복합적이고, 다원적인 지역의 특징을 나타내고자 하였습니다.",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529729/Frame29_l0fvyj.svg"]
  },

    {
    id: "11",
    number: "11",
    title: "낯선 존재",
    year: 2022,
    script: "",
    script2: "개인 프로젝트",
    category: "그래픽 디자인",
    description3: "서로 다른 모양을 지닌 사람들. 인간이야말로 우주의 진정한 낯선 생명체이면서도 외계인이 아닐까라는 관점에서 시작된 실험적인 커뮤니케이션 프로젝트입니다. 사람들 사이에서 거리 두기가 익숙해진 코로나 시절,",
    description4: "타자의 관점에서 바라본 우리의 낯선 모습을 표현하기 위해서 입을 수 있는 슬로건을 제작하였습니다. 슬로건을 입고 서울 시내의 올림픽 공원에 돌아다니며 사람들에게 낯선 소통 방식을 통한 경험을 실험적으로 전달하고자 하였습니다.",
    description5: "",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762531168/alien1_t0m001.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762531174/alien2_x6yhpp.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762531185/alien3_xavqbz.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762531371/alien4_fbuja6.png"],
        textSets: [
    {
      title: "",
      texts: [
        "이 슬로건은 한때 외계인의 문양이라고 알려진 '크롭 서클'에서 모티브로 얻어 제작되었습니다. '크롭 서클'은 한동안 외계인이 그린 문양이라고 알려졌지만, 인간이 만들어낸 독특한 문양으로 밝혀진 아이러니한 사례 중 하나입니다. 이러한 사례를 기반하여 인간의 인식이 얼마나 낯선 것에 의미를 부여하는지 보여주며 낯섦을 통해 인간 스스로를 돌아보게 만드는 인식의 실험이기도 합니다. ", 
        ""
      ],
      position: { top: "28%", left: "55%" },
      color: "#606060",
      width: "500px"
    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "23%", left: "8%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: ""

    },
    {
      title: "",
      texts: ["", ""],
      position: { top: "23%", left: "8%" },
      color: "#606060", // ✅ 여기에 색상 지정
      width: ""

    },
    {
      title: "",
      texts: ["실제로 슬로건을 착용하고 공공장소에서 실험을 진행했으며, 직접 걸어 다니며 촬영을 수행했습니다. 가만히 앉아 사람들과 간접적으로 어울리거나, 돌아다니며 낯선 대상과의 인간적 소통을 드러내고자 했습니다.", ""],
      position: { top: "58%", left: "55%" },
      color: "#606060",
      width: "500px"

    },
  ],
  }, 

      {
    id: "12",
    number: "12",
    title: "혼잣말의 합창",
    year: 2025,
    script: "",
    script2: "개인 프로젝트 / 4:23 / Adobe Ae",
    category: "영상 디자인",
    description3: "수많은 목소리들이 겹치고 모이면, 하나의 공간을 형성할 만큼 커집니다. 이렇듯 소리에게는 울림과 움직임이라는 특성을 가지고 있습니다. 이러한 소리의 움직임을 표현하기 위해 다양한 공간에서 속삭이는 소리를 직접 녹음하고 중첩시켜 영상 소리를 제작하였습니다.",
    description4: "그리고 이렇게 서로 쌓인 소리들을 글자의 움직임으로 표현했습니다. 여기서 글자는 소리의 의미보다는 소리가 가진 움직임과 울림을 표현하는 매개체로 사용하였습니다. ",
    description5: "여러 사람의 목소리가 겹쳐 들리는 울림이 큰 공간에서 직접 말소리를 녹음하여 영상을 제작했습니다. 큰 공간에서 소리를 들을 때 점차 분해되고 해체되는 소리의 특성을 시각화하여, 그 공간감을 표현합니다.",
    icons: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529352/goldicon1_agj4jm.svg", "https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762529356/goldicon2_r4fkk2.svg"], 
    images: ["https://res.cloudinary.com/dy9kxmf9g/image/upload/v1762527267/Rectangle_tb1lbk.svg"]
  },

   
  // 다른 프로젝트도 동일하게
];
