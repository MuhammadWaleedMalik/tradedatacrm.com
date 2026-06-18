const fs = require('fs');
const path = require('path');

const sourcePath = path.join('d:', 'Batch new', 'New folder', 'nazoanapinenuts', 'src', 'app', 'page.tsx');
const destPath = path.join('d:', 'Batch new', 'New folder', 'tradedatacrm', 'src', 'app', 'page.tsx');

let content = fs.readFileSync(sourcePath, 'utf-8');

// 1. Remove next/image import
content = content.replace(/import Image from "next\/image";\n/, '');

// 2. Replace Next.js Image with native img
// Replace Image with img
content = content.replace(/<Image/g, '<img');
// Remove priority={...}
content = content.replace(/\s*priority(?:=\{[^}]*\})?/g, '');
// Remove sizes="..."
content = content.replace(/\s*sizes="[^"]*"/g, '');
// For the slider images that have `fill`, we change it to className
// We'll just remove `fill` and ensure they have a class that makes them cover the area
// Wait, the slider image in the new code actually uses width/height:
// <Image src={imagesArray[slide.imageKey as keyof typeof imagesArray]} alt={slide.heading} width={550} height={450} className="rounded-2xl shadow-2xl" />
// And other places use width/height too. Next.js <Image> has width/height, <img> accepts them too.
// So we just need to ensure `img` tag syntax is valid. It is.

// 3. Update the imagesArray to use placehold.co
content = content.replace(/slider1: "\/images\/slider-1\.jpg"/, 'slider1: "https://placehold.co/800x600/1a5f7a/FFF?text=Global+Trade"');
content = content.replace(/slider2: "\/images\/slider-2\.jpg"/, 'slider2: "https://placehold.co/800x600/0d3b4f/FFF?text=Market+Analysis"');
content = content.replace(/slider3: "\/images\/slider-3\.jpg"/, 'slider3: "https://placehold.co/800x600/e8a735/FFF?text=Verified+Contacts"');
content = content.replace(/slider4: "\/images\/slider-4\.jpg"/, 'slider4: "https://placehold.co/800x600/1a5f7a/FFF?text=Trade+Records"');
content = content.replace(/slider5: "\/images\/slider-5\.jpg"/, 'slider5: "https://placehold.co/800x600/0d3b4f/FFF?text=Slider+5"');

content = content.replace(/blogMarketAnalysis: "\/images\/blog-market-analysis\.jpg"/, 'blogMarketAnalysis: "https://placehold.co/400x200/eee/333?text=Market+Analysis"');
content = content.replace(/blogCustomerDev: "\/images\/blog-customer-dev\.jpg"/, 'blogCustomerDev: "https://placehold.co/400x200/eee/333?text=Customer+Dev"');
content = content.replace(/blogCompetitor: "\/images\/blog-competitor\.jpg"/, 'blogCompetitor: "https://placehold.co/400x200/eee/333?text=Competitor+Monitoring"');
content = content.replace(/blogCRM: "\/images\/blog-crm\.jpg"/, 'blogCRM: "https://placehold.co/400x200/eee/333?text=CRM"');

content = content.replace(/dataContact: "\/images\/data-contact\.jpg"/, 'dataContact: "https://placehold.co/500x250/1a5f7a/FFF?text=Contact+Info"');
content = content.replace(/dataTrade: "\/images\/data-trade\.jpg"/, 'dataTrade: "https://placehold.co/500x250/0d3b4f/FFF?text=Trade+Data"');
content = content.replace(/dataMarket: "\/images\/data-market\.jpg"/, 'dataMarket: "https://placehold.co/500x250/e8a735/FFF?text=Market+Trend"');

content = content.replace(/client1: "\/images\/client-1\.jpg"/, 'client1: "https://placehold.co/100x100/ccc/666?text=C1"');
content = content.replace(/client2: "\/images\/client-2\.jpg"/, 'client2: "https://placehold.co/100x100/ccc/666?text=C2"');
content = content.replace(/client3: "\/images\/client-3\.jpg"/, 'client3: "https://placehold.co/100x100/ccc/666?text=C3"');
content = content.replace(/client4: "\/images\/client-4\.jpg"/, 'client4: "https://placehold.co/100x100/ccc/666?text=C4"');
content = content.replace(/client5: "\/images\/client-5\.jpg"/, 'client5: "https://placehold.co/100x100/ccc/666?text=C5"');
content = content.replace(/client6: "\/images\/client-6\.jpg"/, 'client6: "https://placehold.co/100x100/ccc/666?text=C6"');

content = content.replace(/fullWidthBanner: "\/images\/full-width-banner\.jpg"/, 'fullWidthBanner: "https://placehold.co/1920x500/1a5f7a/FFF?text=Global+Trade+Data"');

// Fix flags by replacing with a generic placeholder or leaving them as is. Let's use placehold.co for flags
content = content.replace(/"\/flags\/[^.]+\.svg"/g, '"https://placehold.co/32x24/ddd/999?text=Flag"');

// 4. Save to both places
fs.writeFileSync(sourcePath, content);
fs.writeFileSync(destPath, content);
console.log('Fixed page.tsx in both nazoanapinenuts and tradedatacrm');
