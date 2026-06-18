const fs = require('fs');
const path = require('path');

const pages = [
  { path: 'market-analysis', title: 'Market Analysis' },
  { path: 'customer-development', title: 'Customer Development' },
  { path: 'competitor-monitoring', title: 'Competitor Monitoring' },
  { path: 'customer-relationship', title: 'Customer Relationship' },
  { path: 'solutions/logistics', title: 'Logistics Solutions' },
  { path: 'solutions/manufacturing', title: 'Manufacturing Solutions' },
  { path: 'data', title: 'Trade Data' },
  { path: 'news', title: 'Tendata News' },
  { path: 'about/company', title: 'Company Overview' },
  { path: 'about/contact', title: 'Contact Us' },
  { path: 'login', title: 'Login to Tendata' },
  { path: 'demo', title: 'Request a Demo' },
  { path: 'events', title: 'Tendata Events' },
  { path: 'industry-news', title: 'Industry News' },
  { path: 'blogs', title: 'Our Blogs' },
  { path: 'cases', title: 'Success Cases' },
  { path: 'franchise', title: 'Franchise Opportunities' }
];

const baseDir = path.join(__dirname, 'src', 'app');

pages.forEach(page => {
  const dirPath = path.join(baseDir, page.path);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  const componentName = page.title.replace(/\s+/g, '');
  const content = `export default function ${componentName}Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-gray-50 text-center px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
        ${page.title}
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
        Learn more about ${page.title} with Tendata. This page is currently under construction.
      </p>
    </div>
  );
}
`;

  fs.writeFileSync(path.join(dirPath, 'page.tsx'), content);
  console.log(`Created page: ${page.path}`);
});
