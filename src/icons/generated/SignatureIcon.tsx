import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignatureIconLight as SignatureIconLightClassic, SignatureIconRegular as SignatureIconRegularClassic, SignatureIconSolid as SignatureIconSolidClassic, SignatureIconThin as SignatureIconThinClassic } from "../static/classic/s.js";
import { SignatureIconDefault as SignatureIconDefaultDuotone, SignatureIconLight as SignatureIconLightDuotone, SignatureIconRegular as SignatureIconRegularDuotone, SignatureIconThin as SignatureIconThinDuotone } from "../static/duotone/s.js";
import { SignatureIconLight as SignatureIconLightSharp, SignatureIconRegular as SignatureIconRegularSharp, SignatureIconSolid as SignatureIconSolidSharp, SignatureIconThin as SignatureIconThinSharp } from "../static/sharp/s.js";
import { SignatureIconLight as SignatureIconLightSharpDuotone, SignatureIconRegular as SignatureIconRegularSharpDuotone, SignatureIconSolid as SignatureIconSolidSharpDuotone, SignatureIconThin as SignatureIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignatureIconLightClassic,
    "regular": SignatureIconRegularClassic,
    "solid": SignatureIconSolidClassic,
    "thin": SignatureIconThinClassic,
  },
  "duotone": {
    "default": SignatureIconDefaultDuotone,
    "light": SignatureIconLightDuotone,
    "regular": SignatureIconRegularDuotone,
    "thin": SignatureIconThinDuotone,
  },
  "sharp": {
    "light": SignatureIconLightSharp,
    "regular": SignatureIconRegularSharp,
    "solid": SignatureIconSolidSharp,
    "thin": SignatureIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignatureIconLightSharpDuotone,
    "regular": SignatureIconRegularSharpDuotone,
    "solid": SignatureIconSolidSharpDuotone,
    "thin": SignatureIconThinSharpDuotone,
  },
};

export const SignatureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
