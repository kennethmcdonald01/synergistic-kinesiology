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
      setHref("sms:+61488823762");
    }
  }, []);

  return <><a href={href} className={className}>{children}</a><span className="mx-2" aria-hidden="true">·</span><a href="sms:+61488823762" className={className}>Send SMS</a><span className="mx-2" aria-hidden="true">·</span><a href="tel:+61488823762" className={className}>Call</a></>;
}
