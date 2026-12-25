import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopeCertificateIconLight as EnvelopeCertificateIconLightClassic, EnvelopeCertificateIconRegular as EnvelopeCertificateIconRegularClassic, EnvelopeCertificateIconSolid as EnvelopeCertificateIconSolidClassic, EnvelopeCertificateIconThin as EnvelopeCertificateIconThinClassic } from "../static/classic/e.js";
import { EnvelopeCertificateIconDefault as EnvelopeCertificateIconDefaultDuotone, EnvelopeCertificateIconLight as EnvelopeCertificateIconLightDuotone, EnvelopeCertificateIconRegular as EnvelopeCertificateIconRegularDuotone, EnvelopeCertificateIconThin as EnvelopeCertificateIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopeCertificateIconLight as EnvelopeCertificateIconLightSharp, EnvelopeCertificateIconRegular as EnvelopeCertificateIconRegularSharp, EnvelopeCertificateIconSolid as EnvelopeCertificateIconSolidSharp, EnvelopeCertificateIconThin as EnvelopeCertificateIconThinSharp } from "../static/sharp/e.js";
import { EnvelopeCertificateIconLight as EnvelopeCertificateIconLightSharpDuotone, EnvelopeCertificateIconRegular as EnvelopeCertificateIconRegularSharpDuotone, EnvelopeCertificateIconSolid as EnvelopeCertificateIconSolidSharpDuotone, EnvelopeCertificateIconThin as EnvelopeCertificateIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopeCertificateIconLightClassic,
    "regular": EnvelopeCertificateIconRegularClassic,
    "solid": EnvelopeCertificateIconSolidClassic,
    "thin": EnvelopeCertificateIconThinClassic,
  },
  "duotone": {
    "default": EnvelopeCertificateIconDefaultDuotone,
    "light": EnvelopeCertificateIconLightDuotone,
    "regular": EnvelopeCertificateIconRegularDuotone,
    "thin": EnvelopeCertificateIconThinDuotone,
  },
  "sharp": {
    "light": EnvelopeCertificateIconLightSharp,
    "regular": EnvelopeCertificateIconRegularSharp,
    "solid": EnvelopeCertificateIconSolidSharp,
    "thin": EnvelopeCertificateIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopeCertificateIconLightSharpDuotone,
    "regular": EnvelopeCertificateIconRegularSharpDuotone,
    "solid": EnvelopeCertificateIconSolidSharpDuotone,
    "thin": EnvelopeCertificateIconThinSharpDuotone,
  },
};

export const EnvelopeCertificateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
