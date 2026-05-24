import { jsPDF } from 'jspdf';

// Helper to safely load and convert the image to base64 with absolute robust fallback
function getProfileImageBase64(url: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = url;
    
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const dataURL = canvas.toDataURL('image/jpeg', 0.9);
          resolve(dataURL);
          return;
        }
      } catch (e) {
        console.warn('CORS or Canvas convert failed, using vector profile fallback:', e);
      }
      resolve(null);
    };

    img.onerror = () => {
      resolve(null);
    };
  });
}

// Main high-fidelity PDF resume generation engine
export async function generateResumePDF(): Promise<void> {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4' // 297mm width x 210mm height
  });

  // Load the direct photo uploaded by the user
  const photoUrl = 'https://pasteimg.com/images/2026/05/24/WhatsApp-Image-2026-05-24-at-8.39.13-PM.jpg';
  const profileBase64 = await getProfileImageBase64(photoUrl);

  // Constants
  const PAGE_WIDTH = 297;
  const PAGE_HEIGHT = 210;
  
  // Theme styling colors
  const COLOR_YELLOW = [226, 168, 0];       // #E2A800
  const COLOR_YELLOW_HEX = '#E2A800';
  const COLOR_DARK_CHARCOAL = [31, 31, 31];  // #1F1F1F
  const COLOR_DARK_CHARCOAL_HEX = '#1F1F1F';
  const COLOR_OFFWHITE = [248, 248, 250];    // Slight warm off-white background for slides content
  const COLOR_DARK_SIDEBAR_HEX = '#18181B';  // Zinc 900
  const COLOR_LIGHT_GRAY = '#71717A';

  // Helper inside jspdf to draw rounded rectangles
  const drawStar = (d: jsPDF, x: number, y: number, r: number) => {
    // Elegant fallback representation of a star rating inside comments
    d.setTextColor(226, 168, 0);
    d.setFont('helvetica', 'bold');
    d.setFontSize(10);
    d.text('★', x, y);
  };

  // Helper routine to draw common components of slide layout:
  // vertical sidebar navigation and status bar
  function drawSidebar(d: jsPDF, activeTab: string) {
    // Left sidebar strip 1: Black/Dark column (25mm wide)
    d.setFillColor(24, 24, 27); // Zinc 900
    d.rect(0, 0, 25, PAGE_HEIGHT, 'F');

    // Left sidebar strip 2: Rich Yellow column (32mm wide)
    d.setFillColor(241, 181, 26); // Gold/Yellow
    d.rect(25, 0, 32, PAGE_HEIGHT, 'F');

    // Profile photo circle: Render inside Zinc 900 column at top
    const pX = 12.5;
    const pY = 25;
    const pR = 9;

    // Draw dark border / backing circle
    d.setLineWidth(0.6);
    d.setDrawColor(241, 181, 26); // gold
    d.setFillColor(39, 39, 42); // Zinc 800
    d.circle(pX, pY, pR, 'FD');

    if (profileBase64) {
      try {
        // Embed user's image with circular clipping approximation
        d.addImage(profileBase64, 'JPEG', pX - pR, pY - pR, pR * 2, pR * 2);
        // Draw crisp border over it
        d.circle(pX, pY, pR, 'D');
      } catch (err) {
        // Draw stylized vector human silhouette placeholder
        d.setFillColor(241, 181, 26);
        d.circle(pX, pY - 1.5, 3.2, 'F');
        d.ellipse(pX, pY + 4, 6, 3, 'F');
      }
    } else {
      // Draw stylized vector human silhouette placeholder
      d.setFillColor(241, 181, 26);
      d.circle(pX, pY - 1.5, 3.2, 'F');
      d.ellipse(pX, pY + 4, 6, 3, 'F');
    }

    // Left black column vertical pointer line
    d.setDrawColor(241, 181, 26, 0.4);
    d.setLineWidth(0.3);
    d.line(12.5, 36, 12.5, 180);

    // Timeline dots
    d.setFillColor(241, 181, 26);
    d.circle(12.5, 62, 1, 'F');
    d.circle(12.5, 92, 1, 'F');
    d.circle(12.5, 122, 1, 'F');
    d.circle(12.5, 152, 1, 'F');

    // Arrow down at end of rail
    d.setDrawColor(241, 181, 26);
    d.setLineWidth(0.5);
    d.line(12.5, 180, 12.5, 192);
    d.line(11, 188, 12.5, 192);
    d.line(14, 188, 12.5, 192);

    // Right Sidebar Strip: Vertical navigation items list
    // ITEMS: HOME, ABOUT ME, RESUME, PORTFOLIO, TESTIMONIALS, CONTACT
    const tabs = ['HOME', 'ABOUT ME', 'RESUME', 'PORTFOLIO', 'TESTIMONIALS', 'CONTACT'];
    let currentY = 55;

    tabs.forEach((tab) => {
      const isActive = tab === activeTab;
      
      if (isActive) {
        // Draw active hover background or bold pointer
        d.setFillColor(31, 31, 31);
        d.rect(25, currentY - 5, 32, 8, 'F');
        d.setTextColor(241, 181, 26); // yellow
        d.setFont('helvetica', 'bold');
      } else {
        d.setTextColor(31, 31, 31); // dark grey
        d.setFont('helvetica', 'bold');
      }

      d.setFontSize(7.5);
      // Center relative to yellow strip
      d.text(tab, 41, currentY, { align: 'center' });
      currentY += 19;
    });
  }

  // Common Header title for each slide page
  function drawSlideHeader(d: jsPDF, title: string) {
    // Left decorative bar
    d.setLineWidth(1.2);
    d.setDrawColor(31, 31, 31);
    d.line(65, 30, 85, 30);

    // Large Title
    d.setTextColor(31, 31, 31);
    d.setFont('helvetica', 'bold');
    d.setFontSize(26);
    d.text(title, 91, 34);
  }

  // ====================================================================
  // PAGE 1: TITLE HERO SLIDE
  // ====================================================================
  
  // Left strip decorative vertical blocks
  doc.setFillColor(241, 181, 26); // Yellow bar on far-left border
  doc.rect(0, 45, 10, 120, 'F');
  
  // Right side golden ribbon
  doc.setFillColor(241, 181, 26);
  doc.rect(291, 55, 6, 100, 'F');

  // Let's draw the big high-contract decorative circles on the right side
  const mainCircleX = 220;
  const mainCircleY = 105;
  const mainCircleR = 52;

  // Yellow circle outline wrap around photo
  doc.setLineWidth(0.8);
  doc.setDrawColor(241, 181, 26);
  doc.line(170, 45, 205, 45); // top line
  doc.circle(215, 105, 62, 'D'); // huge gold orbit
  doc.setFillColor(241, 181, 26);
  doc.circle(215, 43, 2.5, 'F'); // decorative orbital bullet
  doc.circle(215, 167, 2.5, 'F'); // decorative orbital bullet

  // Draw main circular portrait border
  doc.setLineWidth(1);
  doc.setDrawColor(31, 31, 31);
  doc.setFillColor(24, 24, 27);
  doc.circle(mainCircleX, mainCircleY, mainCircleR, 'FD');

  if (profileBase64) {
    try {
      doc.addImage(profileBase64, 'JPEG', mainCircleX - mainCircleR, mainCircleY - mainCircleR, mainCircleR * 2, mainCircleR * 2);
      doc.setDrawColor(31, 31, 31);
      doc.circle(mainCircleX, mainCircleY, mainCircleR, 'D');
    } catch {
      // Abstract designer vector icon
      doc.setFillColor(241, 181, 26);
      doc.circle(mainCircleX, mainCircleY - 8, 16, 'F');
      doc.ellipse(mainCircleX, mainCircleY + 22, 30, 16, 'F');
    }
  } else {
    // Abstract designer vector icon
    doc.setFillColor(241, 181, 26);
    doc.circle(mainCircleX, mainCircleY - 8, 16, 'F');
    doc.ellipse(mainCircleX, mainCircleY + 22, 30, 16, 'F');
  }

  // Left Content: "HI THERE", "I'M ARUN"
  doc.setTextColor(241, 181, 26);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.text('HI THERE', 30, 50);

  // Bold line under "HI THERE"
  doc.setLineWidth(1.6);
  doc.setDrawColor(241, 181, 26);
  doc.line(20, 56, 55, 56);

  doc.setTextColor(31, 31, 31);
  doc.setFontSize(44);
  doc.text("I'M ARUN", 26, 90);

  // Banner block 1 (Yellow background, big black text)
  doc.setFillColor(241, 181, 26);
  doc.rect(22, 98, 96, 12, 'F');
  doc.setTextColor(31, 31, 31);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('GRAPHIC DESIGNER', 70, 106.5, { align: 'center' });

  // Banner block 2 (Dark charcoal background, golden text)
  doc.setFillColor(31, 31, 31);
  doc.rect(22, 114, 96, 10, 'F');
  doc.setTextColor(241, 181, 26);
  doc.setFontSize(8.5);
  doc.text('READY TO HANDLE YOUR NEW PROJECT', 70, 120.5, { align: 'center' });

  // Paragraph Summary Intro
  doc.setTextColor(40, 40, 40);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const introY = 138;
  const introBlock = "I'm a Graphic Designer passionate about turning ideas into striking visuals. Blending creativity and strategy to craft designs that connect and inspire.";
  doc.text(doc.splitTextToSize(introBlock, 110), 22, introY);

  // Black action pill "MORE ABOUT ME"
  doc.setFillColor(40, 40, 40);
  doc.rect(35, 165, 36, 12, 'F'); // x = 35, y = 165, w = 36, h = 12
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('MORE ABOUT ME', 53, 172.5, { align: 'center' });


  // ====================================================================
  // PAGE 2: ABOUT ME SLIDE
  // ====================================================================
  doc.addPage();
  drawSidebar(doc, 'ABOUT ME');
  drawSlideHeader(doc, 'ABOUT ME');

  // Subtitle
  doc.setTextColor(31, 31, 31);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text("I'm Arun Mergu, Graphic Designer", 65, 48);

  // Main bio text
  doc.setTextColor(80, 80, 80);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const bioPara = "I'm a passionate graphic designer with a strong eye for detail and a love for transforming ideas into visually compelling designs. With experience in branding, digital design, and print media, I strive to create meaningful visuals that connect with audiences and elevate brands. My process combines creativity, strategy, and storytelling—ensuring every design not only looks great but also communicates effectively.";
  doc.text(doc.splitTextToSize(bioPara, 215), 65, 56);

  // Columns title bands
  // Column Left: "What I Do?"
  doc.setFillColor(241, 181, 26);
  doc.rect(65, 85, 42, 8, 'F');
  doc.setTextColor(31, 31, 31);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('What I Do?', 86, 90.5, { align: 'center' });

  // Column Right: "Softwares I do use"
  doc.setFillColor(241, 181, 26);
  doc.rect(175, 85, 52, 8, 'F');
  doc.setTextColor(31, 31, 31);
  doc.setFontSize(9.5);
  doc.text('Softwares I do use', 201, 90.5, { align: 'center' });

  // Left Column content: What I Do
  let doY = 104;
  const doItems = [
    { name: 'Creative Designs', desc: "I turn ideas into visuals that speak. With a focus on clarity, creativity, and impact, I offer a range of design services to help brands communicate with purpose." },
    { name: "Logo's / UIUX Designs", desc: "Crafting distinctive logos that reflect your brand's essence while designing intuitive UI/UX experiences that users love and remember." },
    { name: 'Content Writing/Research', desc: "Delivering thoughtful content backed by in-depth research that informs, engages and drives your brand's voice." }
  ];

  doItems.forEach((it) => {
    // Small gold bullet card icon
    doc.setFillColor(241, 181, 26);
    doc.circle(70, doY, 3, 'F');
    
    // Draw minimalist draft pen nib indicator in bullet
    doc.setDrawColor(31, 31, 31);
    doc.setLineWidth(0.4);
    doc.line(70, doY - 1.5, 70, doY + 1.5);
    doc.line(68.5, doY, 71.5, doY);

    doc.setTextColor(31, 31, 31);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(it.name, 76, doY + 1);

    doc.setTextColor(100, 100, 100);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(doc.splitTextToSize(it.desc, 90), 66, doY + 5.5);
    doY += 31;
  });

  // Right Column content: Software Grid
  const softwareItems = [
    { title: 'AUTODESK', subtitle: 'Maya', x: 175, y: 100, color: [2, 132, 199] },
    { title: 'ADOBE', subtitle: 'Illustrator', x: 232, y: 100, color: [194, 65, 12] },
    { title: 'ADOBE', subtitle: 'Premier pro', x: 175, y: 125, color: [109, 40, 217] },
    { title: 'ADOBE', subtitle: 'Photoshop', x: 232, y: 125, color: [29, 78, 216] },
    { title: 'ADOBE', subtitle: 'After effects', x: 175, y: 150, color: [126, 34, 206] },
    { title: 'CANVA', subtitle: 'Design Unit', x: 232, y: 150, color: [13, 148, 136] }
  ];

  softwareItems.forEach((sw) => {
    // Draw background block
    doc.setFillColor(244, 244, 246);
    doc.rect(sw.x, sw.y, 50, 18, 'F'); // card size 50 x 18

    // Left border indicator bar
    doc.setFillColor(sw.color[0], sw.color[1], sw.color[2]);
    doc.rect(sw.x, sw.y, 4, 18, 'F');

    // Draw software Initial abbreviation box
    doc.setFillColor(sw.color[0], sw.color[1], sw.color[2]);
    doc.rect(sw.x + 8, sw.y + 4, 10, 10, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    const initial = sw.subtitle === 'Maya' ? 'M' : (sw.subtitle === 'Illustrator' ? 'Ai' : (sw.subtitle === 'Premier pro' ? 'Pr' : (sw.subtitle === 'Photoshop' ? 'Ps' : (sw.subtitle === 'After effects' ? 'Ae' : 'Cv'))));
    doc.text(initial, sw.x + 13, sw.y + 10.5, { align: 'center' });

    // Text labels
    doc.setTextColor(120, 120, 120);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.text(sw.title, sw.x + 21, sw.y + 8);
    doc.setTextColor(31, 31, 31);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text(sw.subtitle, sw.x + 21, sw.y + 13);
  });


  // ====================================================================
  // PAGE 3: RESUME SLIDE
  // ====================================================================
  doc.addPage();
  drawSidebar(doc, 'RESUME');
  drawSlideHeader(doc, 'RESUME');

  // Main education band title
  doc.setFillColor(241, 181, 26);
  doc.rect(65, 45, 42, 8, 'F');
  doc.setTextColor(31, 31, 31);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('EDUCATION', 86, 50.5, { align: 'center' });

  // Educational Timelines (Draw side-by-side structures)
  const eduCards = [
    { title: 'SSC', name: 'Vignan High School', period: 'Secondary Education [2017-2018]', x: 65, y: 58 },
    { title: 'INTER', name: 'SR Junior Collage', period: 'Intermediate [2018-2020]', x: 65, y: 81 },
    { title: 'DEGREE', name: 'Ayyappa Degree Collage', period: 'Bachelor of Arts [2020-2023]', x: 172, y: 58 },
    { title: 'ADVANCED DIPLOMA ANIMATION', name: 'Arena Animation', period: 'Adv.Diploma [2022-2024]', x: 172, y: 81 },
  ];

  eduCards.forEach((ec) => {
    // Badge pill top-left
    doc.setFillColor(31, 31, 31);
    doc.rect(ec.x, ec.y, 45, 5, 'F');
    doc.setTextColor(241, 181, 26);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.text(ec.title, ec.x + 2.5, ec.y + 3.8);

    // School and Date details
    doc.setTextColor(31, 31, 31);
    doc.setFontSize(8.5);
    doc.text(ec.name, ec.x, ec.y + 10);
    doc.setTextColor(110, 110, 110);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(ec.period, ec.x, ec.y + 14.5);
  });

  // Vertical connect rail visual design
  doc.setLineWidth(0.4);
  doc.setDrawColor(31, 31, 31);
  doc.line(160, 50, 160, 95);

  // Main experience band title (Bottom Slide Layer)
  doc.setFillColor(241, 181, 26);
  doc.rect(65, 108, 42, 8, 'F');
  doc.setTextColor(31, 31, 31);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('EXPERIENCE', 86, 113.5, { align: 'center' });

  // Experiential horizontal cards
  const expItems = [
    {
      company: 'MEET OWNER',
      sub: 'MEETOWNER SOLUTIONS PRIVATE LIMITED',
      desc: 'Worked as a Jr.Graphic Designer in a realestate Platform.',
      color: [22, 101, 52], // forest green branding
      x: 65
    },
    {
      company: 'mntechs',
      sub: 'METRIX NOW SOLUTIONS PRIVATE LIMITED',
      desc: 'Worked as a Graphic Designer in a software Company.',
      color: [14, 116, 144], // Cyan blue tech branding
      x: 138
    },
    {
      company: 'MARKET WINGS',
      sub: 'MARKETING WINGS',
      desc: 'Worked as a Jr.Graphic Designer in a Digital Marketing Company.',
      color: [185, 28, 28], // Digital Crimson
      x: 211
    }
  ];

  expItems.forEach((exp) => {
    // Card Block background
    doc.setFillColor(244, 244, 246);
    doc.rect(exp.x, 122, 67, 44, 'F'); // size 67 x 44

    // Top border colored strap
    doc.setFillColor(exp.color[0], exp.color[1], exp.color[2]);
    doc.rect(exp.x, 122, 67, 3, 'F');

    // Logo illustration badge circle
    doc.setFillColor(255, 255, 255);
    doc.circle(exp.x + 10, 135, 4.5, 'F');
    // abstract vector emblem drawing inside circle
    doc.setDrawColor(exp.color[0], exp.color[1], exp.color[2]);
    doc.setLineWidth(0.8);
    doc.line(exp.x + 8.5, 135, exp.x + 11.5, 135);
    doc.line(exp.x + 10, 133.5, exp.x + 11.5, 135);

    // Headline
    doc.setTextColor(exp.color[0], exp.color[1], exp.color[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(exp.company, exp.x + 18, 136.5);

    // Corporate Sub-details
    doc.setTextColor(50, 50, 50);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6);
    doc.text(exp.sub, exp.x + 4, 145);

    // Job narrative text block
    doc.setTextColor(110, 110, 110);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(doc.splitTextToSize(exp.desc, 61), exp.x + 4, 150);
  });


  // ====================================================================
  // PAGE 4: PORTFOLIO SLIDE
  // ====================================================================
  doc.addPage();
  drawSidebar(doc, 'PORTFOLIO');
  drawSlideHeader(doc, 'PORTFOLIO');

  // Split-screen presentation columns for dynamic graphic divisions
  const portCats = [
    { title: 'TECH DESIGNS', color1: [59, 130, 246], color2: [147, 197, 253], x: 65, tag: 'App/Web Portfolios & UI Graphics' },
    { title: 'BIKE DESIGNS', color1: [239, 68, 68], color2: [252, 165, 165], x: 138, tag: 'Racing & Product Advertising' },
    { title: 'REALESTATE DESIGNS', color1: [16, 185, 129], color2: [110, 231, 183], x: 211, tag: 'Luxury Plots & Site Vectors' }
  ];

  portCats.forEach((cat) => {
    // Bullet ribbon heading
    doc.setFillColor(241, 181, 26);
    doc.rect(cat.x, 48, 67, 8, 'F');
    doc.setTextColor(31, 31, 31);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(cat.title, cat.x + 33.5, 53.5, { align: 'center' });

    // Drawing design card stack graphics programmatically to represent masterpieces
    // Card 3 (back)
    doc.setFillColor(220, 220, 225);
    doc.rect(cat.x + 10, 68, 47, 56, 'F');
    doc.setDrawColor(180, 180, 185);
    doc.setLineWidth(0.3);
    doc.rect(cat.x + 10, 68, 47, 56, 'D');

    // Card 2 (middle tilt)
    doc.setFillColor(240, 240, 242);
    doc.rect(cat.x + 5, 73, 47, 56, 'F');
    doc.rect(cat.x + 5, 73, 47, 56, 'D');

    // Card 1 (front focal)
    doc.setFillColor(31, 31, 31);
    doc.rect(cat.x, 78, 47, 56, 'F');

    // Add high-premium branding line graphics on focal card representing layouts
    doc.setFillColor(cat.color1[0], cat.color1[1], cat.color1[2]);
    doc.rect(cat.x, 78, 47, 4, 'F'); // topmost header banner
    doc.circle(cat.x + 23.5, 100, 10, 'F'); // focal circle graphic
    doc.setFillColor(cat.color2[0], cat.color2[1], cat.color2[2]);
    doc.rect(cat.x + 8, 114, 31, 3, 'F'); // content strap
    doc.rect(cat.x + 13, 121, 21, 1.5, 'F'); // content strap 2

    // Category descriptive tag
    doc.setTextColor(100, 100, 100);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(doc.splitTextToSize(cat.tag, 67), cat.x, 142);

    // Decorative arrow link
    doc.setTextColor(241, 181, 26);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('View Project Grid →', cat.x, 158);
  });


  // ====================================================================
  // PAGE 5: TESTIMONIALS SLIDE
  // ====================================================================
  doc.addPage();
  drawSidebar(doc, 'TESTIMONIALS');
  drawSlideHeader(doc, 'TESTIMONIALS');

  // Testimony quadrant cards (4 grid blocks)
  const testimonies = [
    {
      author: 'Sajidha',
      sub: 'Founder, Startup Brand',
      quote: "I had an excellent experience working with Arun! He designed logos and creative materials for my startup company, and his work truly exceeded expectations. His creativity, professionalism, and eye for detail are impressive. Arun perfectly understands client needs and delivers high-quality designs on time.",
      x: 65, y: 46
    },
    {
      author: 'Rishitha Ragana',
      sub: 'Founder & Owner, Restaurant Brand',
      quote: "I run a restaurant, and the graphic designer created a wonderful poster for me! I really loved the creativity and unique style. The design was eye-catching and perfectly suited my brand. Truly amazing work!",
      x: 174, y: 46
    },
    {
      author: 'Muthyala Nayudu',
      sub: 'Founder, Digital Solutions Startup',
      quote: "I had an excellent experience working with Arun. He designed logos, posters, mockups, and mobile screens for my startup, and the results exceeded my expectations. His creativity, attention to detail, and strong design sense are truly commendable. Arun has a remarkable ability to understand the client's vision.",
      x: 65, y: 118
    },
    {
      author: 'Bhavani prasad',
      sub: 'Agency Founder, Digital Marketing Wings',
      quote: "As a small digital marketing agency owner, I appreciate how our Freelance designer goes beyond design - they focus on improving engagement and brand impact. Our clients love the results every time!",
      x: 174, y: 118
    },
  ];

  testimonies.forEach((t) => {
    // Quadrant block size 106 x 60
    doc.setFillColor(244, 244, 246);
    doc.rect(t.x, t.y, 106, 60, 'F');

    // Left border golden rib
    doc.setFillColor(241, 181, 26);
    doc.rect(t.x, t.y, 2.5, 60, 'F');

    // Avatar visual box (mock circle with abstract head indicator)
    doc.setFillColor(220, 220, 225);
    doc.circle(t.x + 12, t.y + 12, 6, 'F');
    doc.setFillColor(120, 120, 130);
    doc.circle(t.x + 12, t.y + 10, 2.5, 'F');
    doc.ellipse(t.x + 12, t.y + 15, 4.5, 2, 'F');

    // Author
    doc.setTextColor(31, 31, 31);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(t.author, t.x + 22, t.y + 11);

    // Subtitle
    doc.setTextColor(110, 110, 110);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.text(t.sub, t.x + 22, t.y + 14.8);

    // Draw 5 stars
    let starX = t.x + 22;
    for (let s = 0; s < 5; s++) {
      drawStar(doc, starX, t.y + 20.5, 1);
      starX += 4;
    }

    // Quote text box
    doc.setTextColor(80, 80, 80);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.text(doc.splitTextToSize(t.quote, 96), t.x + 5, t.y + 27);
  });


  // ====================================================================
  // PAGE 6: CONTACT SLIDE & CONCLUSION
  // ====================================================================
  doc.addPage();
  drawSidebar(doc, 'CONTACT');
  drawSlideHeader(doc, 'CONTACT');

  // Central contact banner statement
  doc.setTextColor(31, 31, 31);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Feel Free to contact me!', 65, 48);

  // Sub narrative
  doc.setTextColor(100, 100, 100);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const contactText = "I'm always open to discussing new projects, creative ideas, or opportunities to bring your vision to life. Let's collaborate and create something amazing together!";
  doc.text(doc.splitTextToSize(contactText, 210), 65, 55);

  // Horizontal arrangement of contact channels
  const channels = [
    { title: 'EMAIL CHANNEL', line1: 'arunjoshcloud@gmail.com', line2: '', x: 65, iconColor: [59, 130, 246] },
    { title: 'TELEPHONE WIRE', line1: '+91 6309 332 132', line2: '+91 9440 442 062', x: 138, iconColor: [245, 158, 11] },
    { title: 'SOCIAL HANDLE', line1: '@-arun-josh', line2: '@arundesignn', x: 211, iconColor: [139, 92, 246] }
  ];

  channels.forEach((ch) => {
    // Background block for card
    doc.setFillColor(244, 244, 246);
    doc.rect(ch.x, 70, 67, 36, 'F');

    // Colored badge circle
    doc.setFillColor(ch.iconColor[0], ch.iconColor[1], ch.iconColor[2]);
    doc.circle(ch.x + 33.5, 78, 5, 'F');
    // minimalist vector cross-hair inside circle
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(0.4);
    doc.line(ch.x + 31.5, 78, ch.x + 35.5, 78);
    doc.line(ch.x + 33.5, 76, ch.x + 33.5, 80);

    // Channel bold name
    doc.setTextColor(31, 31, 31);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(ch.title, ch.x + 33.5, 89, { align: 'center' });

    // Details label
    doc.setTextColor(100, 100, 100);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(ch.line1, ch.x + 33.5, 95, { align: 'center' });
    doc.text(ch.line2, ch.x + 33.5, 99, { align: 'center' });
  });

  // Giant Footer Graphic Statement
  doc.setFillColor(241, 181, 26);
  doc.rect(65, 126, 213, 20, 'F'); // footer band 213 w x 20 h
  doc.setTextColor(31, 31, 31);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text('THANKS FOR PATIENCE!', 171.5, 138.5, { align: 'center' });

  // Outer border framing details
  doc.setDrawColor(241, 181, 26, 0.5);
  doc.setLineWidth(0.3);
  doc.rect(65, 126, 213, 20, 'D');

  // Trigger browser binary saving
  doc.save('Arun_Mergu_Resume.pdf');
}
