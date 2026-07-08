"use client";

import Script from "next/script";

// Free live-chat widget (Tawk.to). To activate:
// 1. Create a free account at https://www.tawk.to
// 2. Copy your Property ID and Widget ID from Admin > Channels > Chat Widget
// 3. Add them as NEXT_PUBLIC_TAWK_PROPERTY_ID and NEXT_PUBLIC_TAWK_WIDGET_ID
//    in Vercel's environment variables (see DEPLOYMENT.md)
// Until those are set, this component renders nothing.

export default function ChatWidget() {
  const propertyId = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID;
  const widgetId = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID;

  if (!propertyId || !widgetId) return null;

  return (
    <Script id="tawk-widget" strategy="lazyOnload">
      {`
        var Tawk_API = Tawk_API || {};
        var Tawk_LoadStart = new Date();
        (function(){
          var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
          s1.async = true;
          s1.src = 'https://embed.tawk.to/${propertyId}/${widgetId}';
          s1.charset = 'UTF-8';
          s1.setAttribute('crossorigin', '*');
          s0.parentNode.insertBefore(s1, s0);
        })();
      `}
    </Script>
  );
}
