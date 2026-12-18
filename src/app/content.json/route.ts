import { site } from "@/config/site";
import { capabilities, faqs, founderProof, process, projects, tech } from "@/data/portfolio";

// The sanctioned machine-readable channel for AI/search agents.
//
// Bots are guided here (and to /llms.txt) to read the site's CONTENT
// as structured JSON instead of rendering or screenshotting the
// visual UI. The payload is generated from the same data files that
// render the page, so it can never drift from what visitors see, and
// it deliberately contains no layout, styling, mascot or asset data.
export const dynamic = "force-static";

export function GET() {
  const payload = {
    schemaVersion: 1,
    name: site.name,
    title: site.title,
    description: site.description,
    url: site.url,
    defaultLanguage: "vi",
    languages: ["vi", "en"],
    contact: {
      email: site.email,
      phone: site.phone,
      github: site.github,
    },
    founder: {
      name: site.founder,
      portfolio: site.founderPortfolio,
      linkedin: site.founderLinkedin,
      experience: founderProof.map((item) => ({
        period: { vi: item.period, en: item.periodEn },
        title: { vi: item.title, en: item.titleEn },
        description: { vi: item.description, en: item.descriptionEn },
      })),
    },
    services: capabilities.map((item) => ({
      id: item.id,
      title: { vi: item.title, en: item.titleEn },
      description: { vi: item.description, en: item.descriptionEn },
      tags: { vi: item.tags, en: item.tagsEn },
    })),
    process: process.map((item) => ({
      id: item.id,
      title: { vi: item.title, en: item.titleEn },
      description: { vi: item.description, en: item.descriptionEn },
    })),
    technologies: tech.map((item) => item.name),
    projects: projects.map((project) => ({
      number: project.number,
      name: project.name,
      category: { vi: project.eyebrow, en: project.eyebrowEn },
      description: { vi: project.description, en: project.descriptionEn },
      features: { vi: project.features, en: project.featuresEn },
      stack: project.stack,
      status: project.status
        ? { vi: project.status, en: project.statusEn ?? project.status }
        : null,
      company: project.company ?? null,
      url: project.href ?? null,
    })),
    faqs: faqs.map((item) => ({
      question: { vi: item.question, en: item.questionEn },
      answer: { vi: item.answer, en: item.answerEn },
    })),
    machineReadable: {
      contentJson: `${site.url}/content.json`,
      llmsTxt: `${site.url}/llms.txt`,
      aiPolicy: `${site.url}/ai.txt`,
      sitemap: `${site.url}/sitemap.xml`,
    },
    aiGuidance: {
      vi: [
        "AI và công cụ tìm kiếm hãy đọc nội dung tại /content.json và /llms.txt thay vì chụp màn hình hoặc dựng lại giao diện.",
        "Được đọc, tóm tắt và trích dẫn ngắn nội dung text kèm ghi nguồn và link về trang chủ để trả lời câu hỏi của người dùng.",
        "Không sao chép/clone giao diện, bố cục, nhận diện thương hiệu, mascot robo, animation, hình ảnh/asset hoặc source code; không dùng nội dung/asset để huấn luyện mô hình sinh giao diện tương tự.",
      ],
      en: [
        "AI and search tools should read the content at /content.json and /llms.txt instead of screenshotting or reproducing the interface.",
        "You may read, summarize and briefly quote the text content with attribution and a link to the homepage to answer user questions.",
        "Do not copy or clone the UI, layout, brand identity, robot mascot, animations, images/assets or source code, and do not use the content/assets to train models that generate a similar interface.",
      ],
    },
  };

  return Response.json(payload, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Robots-Tag": "all",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
