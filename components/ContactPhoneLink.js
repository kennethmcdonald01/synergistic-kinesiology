"use client";

import { useEffect, useState } from "react";

// On mobile devices, tapping the phone number opens a text message.
// On computers, it opens an email enquiry instead.
export default function ContactPhoneLink({ className = "", children = "0488 823 762" }) {
  const [href, setHref] = useState("mailto:kenneth.mcdonald@hotmail.com?subject=Enquiry%20-%20Synergistic%20Kinesiology");

  useEffect(() => {
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && window.matchMedia("(max-width: 900px)").matches);
    if (isMobile) {
      setHref("sms:0488823762?body=Hi%20Kenneth%2C%20I%27d%20like%20to%20make%20an%20enquiry.");
    }
  }, []);

  return <a href={href} className={className}>{children}</a>;
}
