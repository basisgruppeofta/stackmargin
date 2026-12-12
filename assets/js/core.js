(function () {
  "use strict";

  const TOOLS_REGISTRY = [
    {
      slug: "payment-fee-calculator",
      url: "/payment-fee-calculator/",
      title: "Payment Processing Fee Calculator",
      category: "Payments & FX",
      description:
        "Compare Stripe, PayPal, Square, Helcim, and Wise Business fees by average order value, monthly volume, and international share."
    },
    {
      slug: "ecommerce-profit-margin-calculator",
      url: "/ecommerce-profit-margin-calculator/",
      title: "Ecommerce Profit Margin & Break-Even ROAS Calculator",
      category: "Ecommerce",
      description:
        "Calculate true net margin, unit contribution profit, and break-even ROAS after COGS, shipping, ad spend, and gateway fees."
    },
    {
      slug: "freelance-rate-calculator",
      url: "/freelance-rate-calculator/",
      title: "Freelance Hourly Rate & Retainer Calculator",
      category: "Freelance & Agency",
      description:
        "Convert your target annual take-home income into an exact hourly rate, day rate, and monthly retainer after taxes and unbilled time."
    },
    {
      slug: "international-wire-fee-calculator",
      url: "/international-wire-fee-calculator/",
      title: "International Wire & FX Fee Calculator",
      category: "Payments & FX",
      description:
        "Compare hidden bank FX markups and SWIFT wire fees against Wise Business, Payoneer, and PayPal on cross-border invoices."
    },
    {
      slug: "shopify-cost-calculator",
      url: "/shopify-cost-calculator/",
      title: "Shopify Real Cost Calculator",
      category: "Ecommerce",
      description:
        "Model true monthly Shopify TCO across Basic, Grow, Advanced, and Plus plans including app stack and gateway fees."
    },
    {
      slug: "email-marketing-cost-calculator",
      url: "/email-marketing-cost-calculator/",
      title: "Email Marketing Cost Calculator",
      category: "SaaS & Email",
      description:
        "Compare subscriber-tier and send-volume pricing across Kit, ActiveCampaign, Mailchimp, and Brevo from 500 to 100,000+ contacts."
    },
    {
      slug: "saas-churn-ltv-calculator",
      url: "/saas-churn-ltv-calculator/",
      title: "SaaS Churn, LTV & MRR Growth Calculator",
      category: "SaaS & Email",
      description:
        "Model monthly churn impact on Customer Lifetime Value (LTV), CAC payback period, and 12-month ARR trajectory."
    },
    {
      slug: "agency-margin-calculator",
      url: "/agency-margin-calculator/",
      title: "Agency Project Margin & Utilization Calculator",
      category: "Freelance & Agency",
      description:
        "Calculate gross margin per client project, effective hourly rate, break-even hours, and the impact of scope creep."
    },
    {
      slug: "saas-annual-discount-calculator",
      url: "/saas-annual-discount-calculator/",
      title: "Annual vs. Monthly SaaS Billing Cashflow Calculator",
      category: "SaaS & Email",
      description:
        "Determine optimal annual-plan discount % to maximize upfront cashflow without eroding 12-month customer LTV."
    },
    {
      slug: "fulfillment-cost-calculator",
      url: "/fulfillment-cost-calculator/",
      title: "3PL & Dropshipping Fulfillment Cost Calculator",
      category: "Ecommerce",
      description:
        "Compare self-fulfillment vs. 3PL pick-and-pack, storage, and carrier shipping discounts vs. dropshipping."
    },
    {
      slug: "cloud-hosting-cost-calculator",
      url: "/cloud-hosting-cost-calculator/",
      title: "Cloud Hosting TCO Calculator",
      category: "SaaS & Email",
      description:
        "Compare Managed WordPress, Cloudways, VPS, and static edge hosting costs including DevOps maintenance hours."
    },
    {
      slug: "vat-reverse-margin-calculator",
      url: "/vat-reverse-margin-calculator/",
      title: "VAT & Sales Tax Reverse Margin Calculator",
      category: "Ecommerce",
      description:
        "Strip VAT or GST out of tax-inclusive retail prices to find true net revenue, tax liability, and wholesale margin."
    },
    {
      slug: "affiliate-roi-calculator",
      url: "/affiliate-roi-calculator/",
      title: "Influencer & Affiliate Campaign ROI Calculator",
      category: "Ecommerce",
      description:
        "Calculate net profit, effective CPA, ROAS, and break-even conversion rate for creator sponsorships."
    },
    {
      slug: "contractor-vs-employee-calculator",
      url: "/contractor-vs-employee-calculator/",
      title: "Contractor vs. Full-Time Employee Cost Calculator",
      category: "Freelance & Agency",
      description:
        "Compare loaded salaried employment cost (taxes, benefits, PTO, overhead) against independent contractor rates."
    },
    {
      slug: "sponsorship-cpm-calculator",
      url: "/sponsorship-cpm-calculator/",
      title: "Newsletter & Podcast Sponsorship CPM Calculator",
      category: "SaaS & Email",
      description:
        "Price newsletter and podcast ad slots using audience reach, open rates, CTR, and B2B/B2C CPM benchmarks."
    },
    {
      slug: "best-payment-processor-high-ticket",
      url: "/best-payment-processor-high-ticket/",
      title: "Best Payment Processor for High-Ticket Invoices ($2,000+)",
      category: "Payments & FX",
      description:
        "Compare Wise Business, Stripe ACH, Helcim, Stripe Cards, and PayPal on $2,000 to $25,000+ B2B invoices."
    },
    {
      slug: "best-business-bank-freelancers",
      url: "/best-business-bank-freelancers/",
      title: "Best Business Bank for International Freelancers",
      category: "Payments & FX",
      description:
        "Compare Wise Business, Mercury, Payoneer, and traditional banks on multi-currency receiving and FX spreads."
    },
    {
      slug: "best-email-platform-10k-subscribers",
      url: "/best-email-platform-10k-subscribers/",
      title: "Best Email Marketing Platform for 10,000+ Subscribers",
      category: "SaaS & Email",
      description:
        "Compare Brevo, Kit, ActiveCampaign, and Mailchimp when your list scales past 10,000 to 100,000+ contacts."
    },
    {
      slug: "best-ecommerce-platform-low-margin",
      url: "/best-ecommerce-platform-low-margin/",
      title: "Best Ecommerce Platform for Low-Margin Physical Products",
      category: "Ecommerce",
      description:
        "Compare Shopify, WooCommerce + Hostinger, and BigCommerce when every 0.5% in fees impacts net margin."
    },
    {
      slug: "best-accounting-software-consultants",
      url: "/best-accounting-software-consultants/",
      title: "Best Accounting Software for Solo Consultants",
      category: "Freelance & Agency",
      description:
        "Compare FreshBooks, Xero, Wave, and QuickBooks on retainer invoicing, time tracking, and multi-currency."
    }
  ];

  function safeNumber(value, fallback) {
    if (fallback === undefined) fallback = 0;
    const num = typeof value === "number" ? value : parseFloat(String(value).replace(/,/g, ""));
    return Number.isFinite(num) ? num : fallback;
  }

  function clampMin(value, min) {
    if (min === undefined) min = 0;
    return value < min ? min : value;
  }

  function formatCurrency(value, currency, decimals) {
    if (!currency) currency = "USD";
    if (decimals === undefined) decimals = 2;
    const num = safeNumber(value, 0);
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency,
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }).format(num);
    } catch (e) {
      return "$" + num.toFixed(decimals);
    }
  }

  function formatPercent(value, decimals) {
    if (decimals === undefined) decimals = 1;
    return safeNumber(value, 0).toFixed(decimals) + "%";
  }

  function formatNumber(value, decimals) {
    if (decimals === undefined) decimals = 0;
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(safeNumber(value, 0));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let cachedConfig = null;

  async function loadMonetizationConfig() {
    if (cachedConfig) return cachedConfig;
    try {
      const response = await fetch("/config/monetization.json", { cache: "no-store" });
      if (!response.ok) throw new Error("Config fetch failed");
      cachedConfig = await response.json();
      return cachedConfig;
    } catch (err) {
      return null;
    }
  }

  async function renderMonetization(containerId, categoryKey, contextText) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const config = await loadMonetizationConfig();
    if (!config || !config.categories || !config.categories[categoryKey]) {
      return;
    }

    const category = config.categories[categoryKey];
    const disclosure = (config.site && config.site.disclosureText) || "";
    const offers = Array.isArray(category.offers) ? category.offers : [];

    const contextBanner = contextText
      ? '<div class="cta-context-banner">' + escapeHtml(contextText) + "</div>"
      : "";

    const cardsHtml = offers
      .map(function (offer) {
        const winnerClass = offer.isWinner ? " is-winner" : "";
        const btnClass = offer.isWinner ? "btn-primary" : "btn-secondary";
        return (
          '<article class="cta-card' +
          winnerClass +
          '">' +
          "<div>" +
          '<span class="cta-badge">' +
          escapeHtml(offer.badge || "Recommended") +
          "</span>" +
          "<h3>" +
          escapeHtml(offer.name) +
          "</h3>" +
          "<p>" +
          escapeHtml(offer.tagline) +
          "</p>" +
          '<div class="cta-meta"><strong>Pricing:</strong> ' +
          escapeHtml(offer.pricingSummary) +
          "</div>" +
          '<div class="cta-meta"><strong>Best for:</strong> ' +
          escapeHtml(offer.bestFor) +
          "</div>" +
          "</div>" +
          '<a class="' +
          btnClass +
          '" href="' +
          escapeHtml(offer.url) +
          '" target="_blank" rel="' +
          escapeHtml(offer.rel || "sponsored noopener noreferrer") +
          '">' +
          escapeHtml(offer.ctaLabel || "Learn More") +
          "</a>" +
          "</article>"
        );
      })
      .join("");

    container.innerHTML =
      '<section class="cta-section" aria-label="Recommended Providers">' +
      '<div class="cta-header">' +
      "<h2>" +
      escapeHtml(category.ctaHeading || "Recommended Tools") +
      "</h2>" +
      "<p>" +
      escapeHtml(category.ctaSubheading || "") +
      "</p>" +
      "</div>" +
      contextBanner +
      '<div class="cta-grid">' +
      cardsHtml +
      "</div>" +
      (disclosure ? '<p class="disclosure-note">' + escapeHtml(disclosure) + "</p>" : "") +
      "</section>";
  }

  function renderRelatedTools(containerId, currentSlug) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const others = TOOLS_REGISTRY.filter(function (tool) {
      return tool.slug !== currentSlug;
    });

    if (!others.length) return;

    const cards = others
      .map(function (tool) {
        return (
          '<article class="tool-card">' +
          "<div>" +
          '<span class="tool-tag">' +
          escapeHtml(tool.category) +
          "</span>" +
          "<h3>" +
          escapeHtml(tool.title) +
          "</h3>" +
          "<p>" +
          escapeHtml(tool.description) +
          "</p>" +
          "</div>" +
          '<a class="tool-link" href="' +
          escapeHtml(tool.url) +
          '">Open Calculator</a>' +
          "</article>"
        );
      })
      .join("");

    container.innerHTML =
      '<section class="related-section">' +
      "<h2>Related Financial &amp; SaaS Calculators</h2>" +
      '<div class="tool-grid">' +
      cards +
      "</div>" +
      "</section>";
  }

  window.StackMargin = {
    TOOLS_REGISTRY: TOOLS_REGISTRY,
    safeNumber: safeNumber,
    clampMin: clampMin,
    formatCurrency: formatCurrency,
    formatPercent: formatPercent,
    formatNumber: formatNumber,
    renderMonetization: renderMonetization,
    renderRelatedTools: renderRelatedTools
  };
})();
