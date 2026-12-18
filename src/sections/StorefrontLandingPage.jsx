import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Leaf,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { BRAND_INFO, JOURNAL_ARTICLES } from '../data/storeData';
import { EcocertSeal } from '../components/BrandAssets';

const PAGE_META = {
  'about-us': {
    eyebrow: 'Our Heritage • Since 2010',
    title: 'About Us',
    subtitle: '“Naija” (derived from Sanskrit meaning authentic) — small-batch organic personal care crafted in Ankola, Karnataka.',
  },
  blogs: {
    eyebrow: 'The Botanical Journal',
    title: 'Blogs & Ritual Guides',
    subtitle: 'Ingredient deep dives, ECOCERT COSMOS certification clarity, and unhurried daily skincare & haircare notes.',
  },
  'contact-us': {
    eyebrow: 'Apothecary Care',
    title: 'Contact Us',
    subtitle: 'Reach our small-batch team in Karnataka for order assistance, routine advice, or bulk enquiries.',
  },
  'refund-policy': {
    eyebrow: 'Policies & Legal',
    title: 'Return & Refund Policy',
    subtitle: 'Transparent, fair resolutions when your parcel arrives damaged, incomplete, or sealed-unopened.',
  },
  'shipping-policy': {
    eyebrow: 'Policies & Legal',
    title: 'Shipping & Delivery Policy',
    subtitle: 'Fresh-batch dispatch from Ankola, Karnataka with complimentary pan-India delivery on ₹499+ orders.',
  },
  'privacy-policy': {
    eyebrow: 'Policies & Legal',
    title: 'Privacy Policy',
    subtitle: 'How Prakruti Products Pvt. Ltd. collects, safeguards, and respects your personal information.',
  },
  'terms-conditions': {
    eyebrow: 'Policies & Legal',
    title: 'Terms & Conditions',
    subtitle: 'Storefront usage, botanical batch variations, GST pricing, and safe external-use guidelines.',
  },
  faq: {
    eyebrow: 'Help Center',
    title: 'Frequently Asked Questions',
    subtitle: 'Quick clarity on ordering, pan-India shipping, refunds, ECOCERT COSMOS standards, and daily botanical rituals.',
  },
};

const FAQ_CATEGORIES = [
  {
    id: 'ordering-shipping',
    title: 'Ordering & Shipping',
    Icon: Truck,
    items: [
      {
        id: 'faq-ship-1',
        q: 'How long does it take to ship and deliver my order?',
        a: 'All orders are freshly packed and dispatched within 24–48 business hours from our Ankola, Karnataka formulation studio. Delivery typically takes 3–5 business days in Bengaluru, coastal Karnataka, and major metros, and 5–7 business days across rest of India.',
      },
      {
        id: 'faq-ship-2',
        q: 'Do you offer free shipping across India?',
        a: `Yes — standard pan-India shipping is completely complimentary on all orders of ₹${BRAND_INFO.freeShippingThreshold} or above. Orders below ₹${BRAND_INFO.freeShippingThreshold} carry a flat ₹49 shipping fee.`,
      },
      {
        id: 'faq-ship-3',
        q: 'Can I ship to a different address from my billing address?',
        a: 'Yes, you can enter a separate recipient name and delivery pin code at checkout — ideal when gifting Naija ORGANICS sets to friends and family anywhere in India.',
      },
      {
        id: 'faq-ship-4',
        q: 'How do I track my order after checkout?',
        a: 'Once your parcel leaves Ankola, you receive an AWB tracking link via SMS and email. You can also check your status anytime using Track Your Order or reach 1800-425-5191.',
      },
    ],
  },
  {
    id: 'orders-payments',
    title: 'Orders & Payments',
    Icon: CreditCard,
    items: [
      {
        id: 'faq-pay-1',
        q: 'What payment methods are accepted on Naija ORGANICS?',
        a: 'We accept UPI (GPay, PhonePe, Paytm), Credit & Debit Cards, Net Banking, and major mobile wallets over PCI-DSS encrypted checkout gateways.',
      },
      {
        id: 'faq-pay-2',
        q: 'What if money was deducted but I did not receive order confirmation?',
        a: `Do not re-place the order immediately. Wait 15–20 minutes for bank gateway reconciliation; if not auto-refunded or confirmed, write to ${BRAND_INFO.email} or call ${BRAND_INFO.phone} with your transaction reference.`,
      },
      {
        id: 'faq-pay-3',
        q: 'Can I modify my delivery address or cancel an order after placing it?',
        a: `Orders can be modified or cancelled only before dispatch from our Ankola facility. Email ${BRAND_INFO.email} or call ${BRAND_INFO.phone} as soon as possible with your Order ID.`,
      },
      {
        id: 'faq-pay-4',
        q: 'Are product prices inclusive of GST?',
        a: 'Yes, every listed price in Indian Rupees (₹) is inclusive of applicable GST, with zero surprise surcharges added at checkout.',
      },
    ],
  },
  {
    id: 'refunds-returns',
    title: 'Refunds & Returns',
    Icon: RefreshCw,
    items: [
      {
        id: 'faq-ret-1',
        q: 'What is your return policy for unopened products?',
        a: 'Sealed, unused items with intact tamper-evident seals and outer packaging are eligible for return within 7 days of delivery.',
      },
      {
        id: 'faq-ret-2',
        q: 'What if my bottle leaks or arrives damaged during transit?',
        a: `Share your Order ID and a parcel photo within 48 hours of delivery at ${BRAND_INFO.email} or ${BRAND_INFO.phone}. We ship a prompt complimentary replacement or issue a full refund.`,
      },
      {
        id: 'faq-ret-3',
        q: 'How long do prepaid refunds take to reflect?',
        a: 'Once approved, refunds settle back to your original payment method (UPI, card, or bank account) within 5–7 business days.',
      },
    ],
  },
  {
    id: 'ingredients-purity',
    title: 'Ingredients & Purity',
    Icon: ShieldCheck,
    items: [
      {
        id: 'faq-ing-1',
        q: 'What does ECOCERT COSMOS-Organic certification mean?',
        a: 'ECOCERT Greenlife audits every step of our certified cleansers and conditioners — verifying organic agricultural percentages, green chemistry, zero petrochemicals or synthetic dyes, and recyclable packaging.',
      },
      {
        id: 'faq-ing-2',
        q: 'Are all Naija ORGANICS formulations vegan and cruelty-free?',
        a: 'Yes. 100% of our hair, face, body cleansers, lotions, and handmade soap bars are plant-based, vegan, and never tested on animals.',
      },
      {
        id: 'faq-ing-3',
        q: 'Why does the hue or aroma shift subtly between batches?',
        a: 'Because we craft small batches using natural botanical extracts and pure essential oils without synthetic colour stabilizers, subtle seasonal variations indicate authentic farm-grown ingredients.',
      },
    ],
  },
  {
    id: 'ritual-usage',
    title: 'Product & Ritual Care',
    Icon: Leaf,
    items: [
      {
        id: 'faq-use-1',
        q: 'Why do sulphate-free cleansers produce gentler foam than regular shampoos?',
        a: 'Harsh SLS/SLES detergents create dry, bubbly foam while stripping your scalp and skin barrier. Our coconut-derived Coco-Glucoside cleanses thoroughly with a creamy micro-lather that preserves natural moisture.',
      },
      {
        id: 'faq-use-2',
        q: 'Are these formulations gentle enough for sensitive skin?',
        a: 'Yes — all formulas avoid sulphates, parabens, mineral oil, and artificial perfumes. However, because we use active botanical oils, we recommend a quick inner-arm patch test if you have known plant allergies.',
      },
      {
        id: 'faq-use-3',
        q: 'How should I store cold-processed handmade soaps so they last longer?',
        a: 'Keep our cold-processed soaps on a well-draining wooden or slotted dish away from direct shower spray so natural glycerin Cure firmness lasts for weeks.',
      },
    ],
  },
];

const REFUND_HIGHLIGHTS = [
  {
    Icon: PackageCheck,
    title: '7-Day Sealed Return',
    detail: 'Unopened items with original tamper-evident seals intact.',
  },
  {
    Icon: RefreshCw,
    title: '48-Hour Damage Claim',
    detail: 'Fast replacement or refund for transit leakage or wrong SKU.',
  },
  {
    Icon: Clock,
    title: '5–7 Business Days',
    detail: 'Refund credited promptly back to your original payment method.',
  },
];

const SHIPPING_HIGHLIGHTS = [
  {
    Icon: Truck,
    title: 'Free Shipping ₹499+',
    detail: 'Complimentary standard shipping across India; flat ₹49 below ₹499.',
  },
  {
    Icon: Clock,
    title: '24–48 Hr Dispatch',
    detail: 'Packed & dispatched fresh from Ankola within 1–2 business days.',
  },
  {
    Icon: MapPin,
    title: '3–7 Days Delivery',
    detail: '3–5 days in metros & Karnataka; 5–7 business days pan-India.',
  },
];

const PRIVACY_SECTIONS = [
  {
    id: 'collect',
    heading: '1. Information We Collect',
    body: 'When you place an order, join the Small-Batch List, or message Customer Care, Prakruti Products Pvt. Ltd. collects only the details required to fulfill your ritual: your name, shipping address, phone number, email address, and encrypted payment confirmation.',
  },
  {
    id: 'usage',
    heading: '2. How We Use Your Details',
    body: 'Your information is used strictly to process orders, send AWB shipment tracking notifications, assist with returns or ritual questions, and share batch updates if you opted into our mailing list. We never sell, rent, or trade customer records to third-party data brokers.',
  },
  {
    id: 'payments',
    heading: '3. Payment Security & Sharing',
    body: 'Online payments are processed through PCI-DSS compliant payment gateways. We share necessary delivery details (recipient name, address, contact number) exclusively with verified logistics partners and order-fulfillment infrastructure so your parcel arrives safely.',
  },
  {
    id: 'cookies',
    heading: '4. Cookies & Preferences',
    body: 'Essential cookies preserve items in your cart drawer and remember applied offer codes across sessions. You may manage or clear browser storage preferences at any time via browser settings.',
  },
  {
    id: 'grievance',
    heading: '5. Your Rights & Contact',
    body: `You may request access, correction, or deletion of your customer account data at any time by writing to ${BRAND_INFO.email} or calling ${BRAND_INFO.phone} (Monday to Saturday, 9:30 AM – 6:30 PM IST).`,
  },
];

const TERMS_SECTIONS = [
  {
    id: 'overview',
    heading: '1. Storefront Overview',
    body: `This storefront is operated by ${BRAND_INFO.manufacturer} (Mfg License: ${BRAND_INFO.mfgLicense}) under the brand Naija ORGANICS. By accessing or purchasing from our storefront, you agree to the guidelines outlined on this page.`,
  },
  {
    id: 'botanicals',
    heading: '2. Natural Batch Variations',
    body: 'Because our cleansers, lotions, and cold-processed soaps are crafted in small batches without synthetic dyes or artificial fragrance stabilizers, gentle seasonal shifts in natural color, thickness, or essential oil aroma may occur and indicate authentic plant origin.',
  },
  {
    id: 'safety',
    heading: '3. External Use & Patch Testing',
    body: 'All Naija ORGANICS formulations are intended strictly for external personal care use. Although formulated with mild COSMOS-Organic actives and zero harsh sulphates or parabens, perform a small inner-arm patch test before first use if you have known botanical sensitivities.',
  },
  {
    id: 'pricing',
    heading: '4. Pricing, Taxes & Promotional Codes',
    body: 'All listed prices in Indian Rupees (₹) are inclusive of applicable GST. Multi-pack bundle savings and promotional codes (such as NAIJA10, RITUAL150, PUREGIFT) apply according to minimum cart thresholds and cannot be exchanged for cash.',
  },
  {
    id: 'jurisdiction',
    heading: '5. Intellectual Property & Governing Law',
    body: 'All Naija ORGANICS wordmarks, packaging photography, and formulations remain the exclusive property of Prakruti Products Pvt. Ltd. Disputes, if any, are subject to applicable Indian law under Karnataka jurisdiction.',
  },
];

/**
 * Dedicated Storefront Landing Pages (`templates/page.*.json`)
 * Covers: About Us, Blogs (The Botanical Journal), Contact Us, Return & Refund Policy,
 * Shipping & Delivery Policy, Privacy Policy, Terms & Conditions.
 * Note: Track Your Order and FAQ remain in PolicyModal as requested.
 */
export default function StorefrontLandingPage({
  pageId,
  onSelectPage,
  onOpenModal,
  onBackToStore,
  onExploreBestsellers,
}) {
  const meta = PAGE_META[pageId] || PAGE_META['about-us'];
  const [selectedArticleId, setSelectedArticleId] = useState(null);
  const [faqQuery, setFaqQuery] = useState('');
  const [activeFaqCatId, setActiveFaqCatId] = useState('all');
  const [openFaqId, setOpenFaqId] = useState('faq-ship-1');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    topic: 'Order & Delivery Support',
    message: '',
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  useEffect(() => {
    setSelectedArticleId(null);
    setContactSubmitted(false);
    setFaqQuery('');
    setActiveFaqCatId('all');
    setOpenFaqId('faq-ship-1');
  }, [pageId]);

  const normalizedFaqQuery = faqQuery.trim().toLowerCase();
  const filteredFaqCategories = FAQ_CATEGORIES.filter(
    (cat) => normalizedFaqQuery || activeFaqCatId === 'all' || cat.id === activeFaqCatId
  )
    .map((cat) => ({
      ...cat,
      items: normalizedFaqQuery
        ? cat.items.filter(
            (item) =>
              item.q.toLowerCase().includes(normalizedFaqQuery) ||
              item.a.toLowerCase().includes(normalizedFaqQuery)
          )
        : cat.items,
    }))
    .filter((cat) => cat.items.length > 0);

  const activeArticle =
    JOURNAL_ARTICLES.find((a) => a.id === selectedArticleId) || null;

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      return;
    }
    setContactSubmitted(true);
  };

  return (
    <div className="bg-[#fbf9eb]">
      {/* Shared Serene Editorial Page Header */}
      <section className="bg-gradient-to-b from-[#e4ebdb]/65 via-[#e4ebdb]/25 to-[#fbf9eb] border-b border-[#eae2da] pt-6 sm:pt-9 pb-7 sm:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] text-xs font-medium text-[#1f2421] hover:text-[#4a6d52] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Storefront</span>
            </button>

            <nav aria-label="Breadcrumb" className="text-[11.5px] font-sans text-[#8d7c68]">
              <button
                type="button"
                onClick={onBackToStore}
                className="hover:text-[#4a6d52] transition-colors cursor-pointer"
              >
                Home
              </button>
              <span className="mx-1.5">/</span>
              <span className="text-[#1f2421] font-medium">{meta.title}</span>
            </nav>
          </div>

          <div className="max-w-3xl space-y-2 pt-1">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4a6d52]">
              {meta.eyebrow}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] text-[#1f2421] leading-[1.08]">
              {meta.title}
            </h1>
            <p className="font-sans text-xs sm:text-sm text-[#525854] leading-relaxed">
              {meta.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* PAGE BODY */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11">
        {/* 1. ABOUT US */}
        {pageId === 'about-us' && (
          <div className="space-y-9 sm:space-y-11">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-11 items-center">
              <div className="lg:col-span-6 relative">
                <div className="aspect-[4/3.6] rounded-3xl overflow-hidden border border-[#eae2da] bg-[#e4ebdb]/40 shadow-[0_14px_38px_rgba(31,36,33,0.07)]">
                  <img
                    src="/images/ecocert-editorial.jpg"
                    alt="Naija ORGANICS small-batch botanical formulation studio"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-4 right-4 rounded-2xl bg-[#fbf9eb]/95 backdrop-blur-xs border border-[#eae2da] px-3.5 py-2.5 flex items-center gap-2.5 shadow-md">
                  <EcocertSeal className="w-10 h-10 shrink-0" tone="forest" />
                  <div className="text-[11px] leading-tight">
                    <p className="font-semibold text-[#4a6d52] uppercase tracking-wider">
                      COSMOS Audited
                    </p>
                    <p className="text-[#1f2421]">Ankola, Karnataka</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#1f2421] leading-snug">
                  Where Nature Meets Nurture, Poured Without Shortcuts
                </h2>
                <p className="text-xs sm:text-sm text-[#525854] leading-[1.75]">
                  Founded by {BRAND_INFO.manufacturer}, Naija ORGANICS began with a quiet refusal to
                  compromise daily skincare with petrochemicals, sulphates, or synthetic fragrances.
                  Each wash, lotion, and cold-processed soap bar is crafted in small batches along
                  the foothills of the Western Ghats.
                </p>
                <p className="text-xs sm:text-sm text-[#525854] leading-[1.75]">
                  Our ECOCERT COSMOS-Organic certified cleansers and conditioners undergo independent
                  annual audits—verifying organic crop percentages, green chemistry, vegan sourcing,
                  and recyclable packaging from soil to shower.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onExploreBestsellers}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Explore Bestsellers</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPage('blogs')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] text-[#1f2421] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Read The Journal</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  Icon: Leaf,
                  title: '100% Vegan & Cruelty-Free',
                  body: 'Zero animal derivatives and never tested on animals at any tier of ingredient sourcing or testing.',
                },
                {
                  Icon: ShieldCheck,
                  title: 'ECOCERT COSMOS Certified',
                  body: 'Independently verified organic farming origin, biodegradable surfactants, and zero SLS/SLES or parabens.',
                },
                {
                  Icon: Sparkles,
                  title: `Small-Batch Craft (${BRAND_INFO.mfgLicense})`,
                  body: 'Formulated, cured, and poured in measured batches at our Ankola, Karnataka facility for peak freshness.',
                },
              ].map(({ Icon, title, body }) => (
                <div
                  key={title}
                  className="rounded-2xl bg-white border border-[#eae2da] p-5 space-y-2.5 shadow-[0_6px_20px_rgba(31,36,33,0.03)]"
                >
                  <span className="w-9 h-9 rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="font-editorial text-xl text-[#1f2421]">{title}</h3>
                  <p className="text-xs text-[#525854] leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. BLOGS (THE BOTANICAL JOURNAL) */}
        {pageId === 'blogs' && (
          <div className="space-y-8">
            {activeArticle ? (
              <article className="rounded-3xl bg-white border border-[#eae2da] overflow-hidden shadow-[0_12px_32px_rgba(31,36,33,0.05)]">
                <div className="aspect-[16/9] sm:aspect-[16/7] bg-[#e4ebdb]/40 overflow-hidden">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="max-w-3xl mx-auto px-5 sm:px-8 py-7 sm:py-10 space-y-5">
                  <button
                    type="button"
                    onClick={() => setSelectedArticleId(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4a6d52] hover:underline cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>All Journal Articles</span>
                  </button>

                  <div className="flex items-center gap-3 text-[11px] text-[#8d7c68]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#e4ebdb] text-[#4a6d52] font-semibold">
                      {activeArticle.category}
                    </span>
                    <span>{activeArticle.readTime}</span>
                  </div>

                  <h2 className="font-editorial text-2xl sm:text-4xl text-[#1f2421] leading-tight">
                    {activeArticle.title}
                  </h2>

                  <div className="space-y-4 pt-2 border-t border-[#eae2da]">
                    {activeArticle.body.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="text-xs sm:text-sm text-[#525854] leading-[1.8]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ) : (
              <>
                {/* Featured Lead Article */}
                <div className="rounded-3xl bg-white border border-[#eae2da] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_10px_28px_rgba(31,36,33,0.05)]">
                  <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[#e4ebdb]/40">
                    <img
                      src={JOURNAL_ARTICLES[0].image}
                      alt={JOURNAL_ARTICLES[0].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                    <div className="flex items-center gap-2.5 text-[11px]">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#4a6d52] text-[#fbf9eb] font-semibold">
                        Featured • {JOURNAL_ARTICLES[0].category}
                      </span>
                      <span className="text-[#8d7c68]">{JOURNAL_ARTICLES[0].readTime}</span>
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl text-[#1f2421] leading-snug">
                      {JOURNAL_ARTICLES[0].title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#525854] leading-relaxed">
                      {JOURNAL_ARTICLES[0].excerpt}
                    </p>
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedArticleId(JOURNAL_ARTICLES[0].id)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Read Article</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* All Journal Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {JOURNAL_ARTICLES.map((post) => (
                    <article
                      key={post.id}
                      className="rounded-2xl bg-white border border-[#eae2da] overflow-hidden flex flex-col justify-between shadow-[0_6px_18px_rgba(31,36,33,0.03)]"
                    >
                      <div>
                        <div className="aspect-[16/10] bg-[#eae2da]/40 overflow-hidden">
                          <img
                            src={post.image}
                            alt={post.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-5 space-y-2.5">
                          <div className="flex items-center justify-between text-[11px] text-[#8d7c68]">
                            <span className="font-semibold text-[#4a6d52]">{post.category}</span>
                            <span>{post.readTime}</span>
                          </div>
                          <h3 className="font-editorial text-xl text-[#1f2421] leading-snug">
                            {post.title}
                          </h3>
                          <p className="text-xs text-[#525854] leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>
                      <div className="px-5 pb-5">
                        <button
                          type="button"
                          onClick={() => setSelectedArticleId(post.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4a6d52] hover:underline cursor-pointer"
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* 3. CONTACT US */}
        {pageId === 'contact-us' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-start">
            {/* Left Care Channels */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-white border border-[#eae2da] p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#1f2421]">Toll-Free Care</p>
                    <a
                      href={`tel:${BRAND_INFO.phone}`}
                      className="text-sm font-semibold text-[#4a6d52] hover:underline"
                    >
                      {BRAND_INFO.phone}
                    </a>
                    <p className="text-[11.5px] text-[#8d7c68] mt-0.5">
                      Monday to Saturday • 9:30 AM – 6:30 PM IST
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#eae2da] flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#1f2421]">Email Support</p>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="text-sm font-semibold text-[#4a6d52] hover:underline break-all"
                    >
                      {BRAND_INFO.email}
                    </a>
                    <p className="text-[11.5px] text-[#8d7c68] mt-0.5">
                      Replies within 1 business day
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#eae2da] flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#1f2421]">
                      Manufacturing Studio
                    </p>
                    <p className="text-xs text-[#525854] leading-relaxed mt-0.5">
                      {BRAND_INFO.manufacturer}
                    </p>
                    <p className="text-[11px] font-medium text-[#8d7c68] mt-1">
                      Mfg License: {BRAND_INFO.mfgLicense}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Message Form */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#eae2da] p-5 sm:p-7 shadow-[0_10px_28px_rgba(31,36,33,0.04)]">
              {contactSubmitted ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-11 h-11 text-[#4a6d52] mx-auto" />
                  <h2 className="font-editorial text-2xl text-[#1f2421]">
                    Thank You, {contactForm.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#525854] max-w-md mx-auto">
                    Your note regarding <strong>{contactForm.topic}</strong> has been logged for our
                    Ankola care desk ({BRAND_INFO.email}). We’ll reply to {contactForm.email} within
                    1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactForm({
                        name: '',
                        email: '',
                        topic: 'Order & Delivery Support',
                        message: '',
                      });
                    }}
                    className="inline-flex items-center px-5 py-2 rounded-full bg-[#e4ebdb] text-[#4a6d52] text-xs font-semibold cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <h2 className="font-editorial text-2xl text-[#1f2421]">
                    Write to Our Care Team
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#1f2421] mb-1">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Ananya Rao"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#fbf9eb] border border-[#eae2da] text-xs sm:text-sm text-[#1f2421] focus:outline-none focus:border-[#4a6d52]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#1f2421] mb-1">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="ananya@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#fbf9eb] border border-[#eae2da] text-xs sm:text-sm text-[#1f2421] focus:outline-none focus:border-[#4a6d52]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-medium text-[#1f2421] mb-1">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={contactForm.topic}
                      onChange={(e) => setContactForm((p) => ({ ...p, topic: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fbf9eb] border border-[#eae2da] text-xs sm:text-sm text-[#1f2421] focus:outline-none focus:border-[#4a6d52]"
                    >
                      <option>Order &amp; Delivery Support</option>
                      <option>Return or Damage Claim</option>
                      <option>Ingredient &amp; Routine Advice</option>
                      <option>Bulk / Retail Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#1f2421] mb-1">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Include your Order ID (e.g. #NO-4821) if asking about an order..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fbf9eb] border border-[#eae2da] text-xs sm:text-sm text-[#1f2421] focus:outline-none focus:border-[#4a6d52]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* 4. RETURN & REFUND POLICY */}
        {pageId === 'refund-policy' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {REFUND_HIGHLIGHTS.map(({ Icon, title, detail }) => (
                <div
                  key={title}
                  className="rounded-2xl bg-white border border-[#eae2da] p-5 space-y-2 shadow-[0_6px_18px_rgba(31,36,33,0.03)]"
                >
                  <span className="w-9 h-9 rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h2 className="font-editorial text-xl text-[#1f2421]">{title}</h2>
                  <p className="text-xs text-[#525854] leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 rounded-3xl bg-white border border-[#eae2da] p-6 sm:p-8 divide-y divide-[#eae2da]">
                {[
                  {
                    heading: '1. Return Eligibility Window',
                    body: 'We accept returns on sealed, unused products within 7 days of delivery with all original tamper-evident seals, outer cartons, and batch labels intact.',
                  },
                  {
                    heading: '2. Damaged, Leaking, or Incorrect Items',
                    body: `If your parcel arrives damaged in transit or contains an incorrect item, share your Order ID and a clear parcel photo within 48 hours to ${BRAND_INFO.email} or ${BRAND_INFO.phone}. We will arrange an immediate complimentary replacement or full refund.`,
                  },
                  {
                    heading: '3. Non-Returnable Hygiene Exceptions',
                    body: 'Because personal care formulas contain active plant extracts without harsh synthetic preservatives, opened pumps, broken bottle seals, or partially used soap bars cannot be restocked or refunded unless defective on arrival.',
                  },
                  {
                    heading: '4. Order Cancellations & Refund Timelines',
                    body: 'Orders may be cancelled prior to dispatch from our Ankola facility. Approved refunds are processed back to the original payment method within 5–7 business days (UPI/cards/netbanking).',
                  },
                ].map((sec, idx) => (
                  <div key={sec.heading} className={idx === 0 ? 'pb-5' : 'py-5 last:pb-0'}>
                    <h3 className="font-editorial text-xl sm:text-2xl text-[#1f2421] mb-1.5">
                      {sec.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#525854] leading-[1.75]">{sec.body}</p>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-3xl bg-[#e4ebdb]/65 border border-[#4a6d52]/15 p-5 sm:p-6 space-y-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4a6d52]">
                    How Resolutions Work
                  </p>
                  <ol className="space-y-3 text-xs text-[#1f2421]">
                    {[
                      'Email your Order ID & photo within 48 hours for transit issues, or request return within 7 days.',
                      'Our Ankola care desk verifies the claim within 1 business day.',
                      'Pickup/replacement ships immediately or refund settles in 5–7 business days.',
                    ].map((step, i) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#4a6d52] text-[#fbf9eb] text-[10px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                          0{i + 1}
                        </span>
                        <span className="leading-relaxed text-[#525854]">{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="pt-2 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectPage('contact-us')}
                      className="w-full py-2.5 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Initiate a Request
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal('track-order')}
                      className="w-full py-2.5 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] text-[#1f2421] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Track My Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. SHIPPING & DELIVERY POLICY */}
        {pageId === 'shipping-policy' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {SHIPPING_HIGHLIGHTS.map(({ Icon, title, detail }) => (
                <div
                  key={title}
                  className="rounded-2xl bg-white border border-[#eae2da] p-5 space-y-2 shadow-[0_6px_18px_rgba(31,36,33,0.03)]"
                >
                  <span className="w-9 h-9 rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h2 className="font-editorial text-xl text-[#1f2421]">{title}</h2>
                  <p className="text-xs text-[#525854] leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-white border border-[#eae2da] p-6 sm:p-8 divide-y divide-[#eae2da]">
              {[
                {
                  heading: '1. Dispatch Schedule from Ankola, Karnataka',
                  body: 'All orders placed Monday through Saturday before 1:00 PM IST are hand-packed with cushioning protection and dispatched within 24–48 business hours from our Ankola formulation studio.',
                },
                {
                  heading: '2. Free Shipping Threshold & Charges',
                  body: `Standard pan-India shipping is complimentary on all orders of ₹${BRAND_INFO.freeShippingThreshold} or above. Orders below ₹${BRAND_INFO.freeShippingThreshold} incur a flat ₹49 standard delivery charge shown transparently at checkout.`,
                },
                {
                  heading: '3. Delivery Timelines & Serviceability',
                  body: 'Deliveries across Bengaluru, coastal Karnataka, and major Indian metros arrive within 3–5 business days. Rest-of-India pin codes arrive in 5–7 business days via trusted surface and air courier partners.',
                },
                {
                  heading: '4. Tracking & Failed Delivery Attempts',
                  body: 'An automated tracking link (AWB) is sent via email and SMS once dispatched. In case of an unreachable pin code or missed doorstep delivery, couriers attempt 2–3 re-deliveries before returning the parcel to our warehouse.',
                },
              ].map((sec, idx) => (
                <div key={sec.heading} className={idx === 0 ? 'pb-5' : 'py-5 last:pb-0'}>
                  <h3 className="font-editorial text-xl sm:text-2xl text-[#1f2421] mb-1.5">
                    {sec.heading}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525854] leading-[1.75]">{sec.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6 & 7. PRIVACY POLICY & TERMS & CONDITIONS */}
        {(pageId === 'privacy-policy' || pageId === 'terms-conditions') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <aside className="lg:col-span-4 rounded-2xl bg-white border border-[#eae2da] p-5 lg:sticky lg:top-[92px] space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4a6d52]">
                On This Page
              </p>
              <ul className="space-y-2 text-xs text-[#525854]">
                {(pageId === 'privacy-policy' ? PRIVACY_SECTIONS : TERMS_SECTIONS).map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#legal-${sec.id}`}
                      className="block py-0.5 hover:text-[#4a6d52] transition-colors"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#eae2da] text-[11px] text-[#8d7c68]">
                Effective 2026 • {BRAND_INFO.website}
              </div>
            </aside>

            <div className="lg:col-span-8 rounded-3xl bg-white border border-[#eae2da] p-6 sm:p-8 divide-y divide-[#eae2da]">
              {(pageId === 'privacy-policy' ? PRIVACY_SECTIONS : TERMS_SECTIONS).map(
                (sec, idx) => (
                  <div
                    key={sec.id}
                    id={`legal-${sec.id}`}
                    className={idx === 0 ? 'pb-5 scroll-mt-24' : 'py-5 last:pb-0 scroll-mt-24'}
                  >
                    <h2 className="font-editorial text-xl sm:text-2xl text-[#1f2421] mb-1.5">
                      {sec.heading}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#525854] leading-[1.75]">{sec.body}</p>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* 8. FAQ HELP CENTER (Pilgrim-Inspired Categorized Search & Accordions) */}
        {pageId === 'faq' && (
          <div className="space-y-7 sm:space-y-9">
            {/* Live FAQ Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center rounded-full bg-white border border-[#eae2da] focus-within:border-[#4a6d52] shadow-[0_8px_24px_rgba(31,36,33,0.04)] px-4 py-2 transition-colors">
                <Search className="w-4 h-4 text-[#8d7c68] shrink-0 mr-2.5" />
                <label htmlFor="faq-search-input" className="sr-only">
                  Search frequently asked questions
                </label>
                <input
                  id="faq-search-input"
                  type="text"
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  placeholder="Search a question (e.g. ECOCERT, shipping, refund, sulphates)..."
                  className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-[#1f2421] placeholder:text-[#8d7c68] focus:outline-none"
                />
                {faqQuery && (
                  <button
                    type="button"
                    onClick={() => setFaqQuery('')}
                    aria-label="Clear FAQ search"
                    className="w-7 h-7 rounded-full hover:bg-[#eae2da]/60 flex items-center justify-center text-[#525854] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Horizontal Category Selector Pills */}
            <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveFaqCatId('all')}
                className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  activeFaqCatId === 'all'
                    ? 'bg-[#4a6d52] text-[#fbf9eb]'
                    : 'bg-white border border-[#eae2da] text-[#1f2421]'
                }`}
              >
                All Topics
              </button>
              {FAQ_CATEGORIES.map((cat) => {
                const active = activeFaqCatId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveFaqCatId(cat.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                      active
                        ? 'bg-[#4a6d52] text-[#fbf9eb]'
                        : 'bg-white border border-[#eae2da] text-[#1f2421]'
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Desktop Sticky Category Rail + Care Box */}
              <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-[92px] space-y-4">
                <div className="rounded-2xl bg-white border border-[#eae2da] p-3 space-y-1">
                  <p className="px-3 pt-1.5 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8d7c68]">
                    Browse by Topic
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveFaqCatId('all')}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      activeFaqCatId === 'all'
                        ? 'bg-[#4a6d52] text-[#fbf9eb]'
                        : 'text-[#1f2421] hover:bg-[#e4ebdb]/55'
                    }`}
                  >
                    <span>All Topics</span>
                    <span
                      className={`text-[10.5px] px-2 py-0.5 rounded-full ${
                        activeFaqCatId === 'all'
                          ? 'bg-[#fbf9eb]/20 text-[#fbf9eb]'
                          : 'bg-[#fbf9eb] text-[#8d7c68]'
                      }`}
                    >
                      {FAQ_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0)}
                    </span>
                  </button>

                  {FAQ_CATEGORIES.map((cat) => {
                    const CatIcon = cat.Icon;
                    const active = activeFaqCatId === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveFaqCatId(cat.id)}
                        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#4a6d52] text-[#fbf9eb]'
                            : 'text-[#1f2421] hover:bg-[#e4ebdb]/55'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5 truncate">
                          <CatIcon
                            className={`w-3.5 h-3.5 shrink-0 ${
                              active ? 'text-[#dbb489]' : 'text-[#4a6d52]'
                            }`}
                          />
                          <span className="truncate">{cat.title}</span>
                        </span>
                        <span
                          className={`text-[10.5px] px-2 py-0.5 rounded-full shrink-0 ${
                            active
                              ? 'bg-[#fbf9eb]/20 text-[#fbf9eb]'
                              : 'bg-[#fbf9eb] text-[#8d7c68]'
                          }`}
                        >
                          {cat.items.length}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Help Box */}
                <div className="rounded-2xl bg-[#e4ebdb]/75 border border-[#4a6d52]/15 p-5 space-y-3">
                  <p className="font-editorial text-xl text-[#1f2421]">Still need help?</p>
                  <p className="text-xs text-[#525854] leading-relaxed">
                    Call toll-free at <strong>{BRAND_INFO.phone}</strong> (Mon–Sat, 9:30 AM – 6:30 PM
                    IST) or write to {BRAND_INFO.email}.
                  </p>
                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectPage('contact-us')}
                      className="w-full py-2.5 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Contact Customer Care
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal('track-order')}
                      className="w-full py-2.5 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] text-[#1f2421] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Track My Order
                    </button>
                  </div>
                </div>
              </aside>

              {/* Right: Grouped Categorized Accordions */}
              <div className="lg:col-span-8 space-y-7">
                {filteredFaqCategories.length === 0 ? (
                  <div className="rounded-3xl bg-white border border-[#eae2da] p-8 text-center space-y-3">
                    <p className="font-editorial text-2xl text-[#1f2421]">
                      No matching questions found
                    </p>
                    <p className="text-xs sm:text-sm text-[#525854]">
                      We couldn’t find any FAQ entry matching “{faqQuery}”.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setFaqQuery('');
                          setActiveFaqCatId('all');
                        }}
                        className="px-5 py-2 rounded-full bg-[#4a6d52] text-[#fbf9eb] text-xs font-semibold cursor-pointer"
                      >
                        Reset Filters
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectPage('contact-us')}
                        className="px-5 py-2 rounded-full bg-[#e4ebdb] text-[#4a6d52] text-xs font-semibold cursor-pointer"
                      >
                        Ask Care Team
                      </button>
                    </div>
                  </div>
                ) : (
                  filteredFaqCategories.map((cat) => {
                    const CatIcon = cat.Icon;
                    return (
                      <div key={cat.id} className="space-y-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center shrink-0">
                            <CatIcon className="w-4 h-4" />
                          </span>
                          <h2 className="font-editorial text-2xl text-[#1f2421]">
                            {cat.title}
                          </h2>
                        </div>

                        <div className="rounded-2xl bg-white border border-[#eae2da] divide-y divide-[#eae2da] px-4 sm:px-6">
                          {cat.items.map((item) => {
                            const isOpen = openFaqId === item.id || Boolean(normalizedFaqQuery);
                            return (
                              <div key={item.id} className="py-3.5 sm:py-4">
                                <button
                                  type="button"
                                  aria-expanded={isOpen}
                                  onClick={() =>
                                    setOpenFaqId(openFaqId === item.id ? null : item.id)
                                  }
                                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer py-1 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a6d52] group"
                                >
                                  <span className="font-sans text-xs sm:text-sm font-medium text-[#1f2421] group-hover:text-[#4a6d52] transition-colors leading-snug">
                                    {item.q}
                                  </span>
                                  <span
                                    className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                      isOpen
                                        ? 'bg-[#4a6d52] border-[#4a6d52] text-white'
                                        : 'bg-[#fbf9eb] border-[#eae2da] text-[#1f2421]'
                                    }`}
                                  >
                                    <ChevronDown
                                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                        isOpen ? 'rotate-180' : ''
                                      }`}
                                    />
                                  </span>
                                </button>

                                {isOpen && (
                                  <p className="pt-2.5 pb-1 pr-6 text-xs sm:text-[13px] text-[#525854] leading-[1.75]">
                                    {item.a}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                )}

                {/* Mobile Care Callout Card */}
                <div className="lg:hidden rounded-2xl bg-[#e4ebdb]/75 border border-[#4a6d52]/15 p-5 space-y-3 text-center">
                  <p className="font-editorial text-xl text-[#1f2421]">Still need help?</p>
                  <p className="text-xs text-[#525854]">
                    Toll-Free {BRAND_INFO.phone} • {BRAND_INFO.email}
                  </p>
                  <div className="flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectPage('contact-us')}
                      className="px-5 py-2 rounded-full bg-[#4a6d52] text-[#fbf9eb] text-xs font-semibold cursor-pointer"
                    >
                      Contact Us
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal('track-order')}
                      className="px-5 py-2 rounded-full bg-white border border-[#eae2da] text-[#1f2421] text-xs font-semibold cursor-pointer"
                    >
                      Track Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
