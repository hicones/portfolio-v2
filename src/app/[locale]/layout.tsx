import type { Metadata } from "next";
import { Inter, Fira_Code, Urbanist } from "next/font/google";
import Script from "next/script";
import "@/styles/globals.css";
import { ScrollProgressBar } from "@/components/app/scroll-progress-bar";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

const inter = Inter({ subsets: ["latin"] });
const firaCode = Fira_Code({ subsets: ["latin"] });
const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hicones Tech",
  description: "hicones.tech portfolio website",
  icons: {
    icon: "/assets/hi.svg",
  },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${inter.className} ${firaCode.className} ${urbanist.className} antialiased`}
        suppressHydrationWarning
      >
        {process.env.NODE_ENV === "development" && (
          <Script id="strip-extension-attrs" strategy="beforeInteractive">
            {`
              (function() {
                var prefixRe = /^(bis_|__processed_)/;
                var counts = new WeakMap();
                var stripAttr = function(el, name) {
                  if (!el.hasAttribute || !el.hasAttribute(name)) return;
                  var c = (counts.get(el) || 0) + 1;
                  if (c <= 4) {
                    counts.set(el, c);
                    el.removeAttribute(name);
                  }
                };
                var cleanEl = function(el) {
                  if (!el || !el.attributes) return;
                  var attrs = Array.from(el.attributes);
                  for (var k = 0; k < attrs.length; k++) {
                    if (prefixRe.test(attrs[k].name)) stripAttr(el, attrs[k].name);
                  }
                };
                var cleanTree = function(root) {
                  cleanEl(root);
                  if (!root || !root.querySelectorAll) return;
                  var all = root.querySelectorAll('[bis_skin_checked],[bis_register]');
                  for (var i = 0; i < all.length; i++) {
                    stripAttr(all[i], 'bis_skin_checked');
                    stripAttr(all[i], 'bis_register');
                  }
                };
                cleanTree(document.documentElement);
                var observer = new MutationObserver(function(mutations) {
                  for (var i = 0; i < mutations.length; i++) {
                    var m = mutations[i];
                    if (m.type === 'attributes' && m.attributeName && prefixRe.test(m.attributeName)) {
                      stripAttr(m.target, m.attributeName);
                    } else if (m.type === 'childList') {
                      for (var j = 0; j < m.addedNodes.length; j++) {
                        var node = m.addedNodes[j];
                        if (node.nodeType === 1) {
                          if (node.hasAttribute('bis_skin_checked')) stripAttr(node, 'bis_skin_checked');
                          if (node.hasAttribute('bis_register')) stripAttr(node, 'bis_register');
                          cleanTree(node);
                        }
                      }
                    }
                  }
                });
                observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true });
                window.addEventListener('load', function() {
                  setTimeout(function() { observer.disconnect(); }, 2500);
                }, { once: true });
              })();
            `}
          </Script>
        )}
        <NextIntlClientProvider messages={messages}>
          <div className="min-h-screen">
            {children}

            <ScrollProgressBar />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
