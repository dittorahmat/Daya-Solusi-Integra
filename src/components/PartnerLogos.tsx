import React from "react";
import bdoLogoImg from "../../assets/bdo-logo.png";
import parkerRussellLogoImg from "../../assets/parker-russell-logo.png";
import grcIntegraLogoImg from "../../assets/grc-integra-logo.png";

interface PartnerLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BdoLogo({ variant = "light", compact = false }: PartnerLogoProps) {
  if (variant === "dark") {
    return (
      <div className="inline-flex items-center bg-white rounded-md px-2.5 py-1.5">
        <img
          src={bdoLogoImg}
          alt="Logo Kemitraan BDO"
          className={compact ? "h-6 w-auto object-contain" : "h-10 w-auto object-contain"}
        />
      </div>
    );
  }

  return (
    <img
      src={bdoLogoImg}
      alt="Logo Kemitraan BDO"
      className={compact ? "h-8 w-auto object-contain" : "h-12 w-auto object-contain"}
    />
  );
}

export function ParkerRussellLogo({ variant = "light", compact = false }: PartnerLogoProps) {
  if (variant === "dark") {
    return (
      <div className="inline-flex items-center bg-white rounded-md px-2.5 py-1.5">
        <img
          src={parkerRussellLogoImg}
          alt="Logo Kemitraan Parker Russell"
          className={compact ? "h-9 w-auto object-contain" : "h-14 w-auto object-contain"}
        />
      </div>
    );
  }

  return (
    <img
      src={parkerRussellLogoImg}
      alt="Logo Kemitraan Parker Russell"
      className={compact ? "h-10 w-auto object-contain" : "h-20 w-auto object-contain"}
    />
  );
}

export function GrcIntegraLogo({ variant = "light", compact = false }: PartnerLogoProps) {
  if (variant === "dark") {
    return (
      <div className="inline-flex items-center bg-white rounded-md px-2.5 py-1.5">
        <img
          src={grcIntegraLogoImg}
          alt="Logo GRC Integra"
          className={compact ? "h-7 w-auto object-contain" : "h-11 w-auto object-contain"}
        />
      </div>
    );
  }

  return (
    <img
      src={grcIntegraLogoImg}
      alt="Logo GRC Integra"
      className={compact ? "h-7 w-auto object-contain" : "h-14 w-auto object-contain"}
    />
  );
}
