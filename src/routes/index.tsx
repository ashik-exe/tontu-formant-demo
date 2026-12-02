import { createFileRoute } from '@tanstack/react-router';
import { Tontu } from '@/components/tontu';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'তন্তু — সুতোয় বোনা শতাব্দীর কাব্য' },
    { name: 'description', content: 'সোনারগাঁয়ের তন্তু: হাতে বোনা ঢাকাই জামদানি, খাঁটি মসলিন ও নকশী ওড়নার অদ্বিতীয় সংগ্রহ।' },
    { property: 'og:title', content: 'তন্তু — সুতোয় বোনা শতাব্দীর কাব্য' },
    { property: 'og:description', content: 'জামদানি ও মসলিনের ভাঁজে ভাঁজে, বাংলার চিরন্তন সৌন্দর্য। সোনারগাঁয়ের হাতে বোনা ঐতিহ্য।' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Tontu,
});
