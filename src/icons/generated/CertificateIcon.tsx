import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CertificateIconLight as CertificateIconLightClassic, CertificateIconRegular as CertificateIconRegularClassic, CertificateIconSolid as CertificateIconSolidClassic, CertificateIconThin as CertificateIconThinClassic } from "../static/classic/c.js";
import { CertificateIconLight as CertificateIconLightDuotone, CertificateIconRegular as CertificateIconRegularDuotone, CertificateIconThin as CertificateIconThinDuotone } from "../static/duotone/c.js";
import { CertificateIconLight as CertificateIconLightSharp, CertificateIconRegular as CertificateIconRegularSharp, CertificateIconSolid as CertificateIconSolidSharp, CertificateIconThin as CertificateIconThinSharp } from "../static/sharp/c.js";
import { CertificateIconLight as CertificateIconLightSharpDuotone, CertificateIconRegular as CertificateIconRegularSharpDuotone, CertificateIconThin as CertificateIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CertificateIconLightClassic,
    "regular": CertificateIconRegularClassic,
    "solid": CertificateIconSolidClassic,
    "thin": CertificateIconThinClassic,
  },
  "duotone": {
    "light": CertificateIconLightDuotone,
    "regular": CertificateIconRegularDuotone,
    "thin": CertificateIconThinDuotone,
  },
  "sharp": {
    "light": CertificateIconLightSharp,
    "regular": CertificateIconRegularSharp,
    "solid": CertificateIconSolidSharp,
    "thin": CertificateIconThinSharp,
  },
  "sharp-duotone": {
    "light": CertificateIconLightSharpDuotone,
    "regular": CertificateIconRegularSharpDuotone,
    "thin": CertificateIconThinSharpDuotone,
  },
};

export const CertificateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
