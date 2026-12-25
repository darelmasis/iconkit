import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CookieBiteIconLight as CookieBiteIconLightClassic, CookieBiteIconRegular as CookieBiteIconRegularClassic, CookieBiteIconSolid as CookieBiteIconSolidClassic, CookieBiteIconThin as CookieBiteIconThinClassic } from "../static/classic/c.js";
import { CookieBiteIconDefault as CookieBiteIconDefaultDuotone, CookieBiteIconLight as CookieBiteIconLightDuotone, CookieBiteIconRegular as CookieBiteIconRegularDuotone, CookieBiteIconThin as CookieBiteIconThinDuotone } from "../static/duotone/c.js";
import { CookieBiteIconLight as CookieBiteIconLightSharp, CookieBiteIconRegular as CookieBiteIconRegularSharp, CookieBiteIconSolid as CookieBiteIconSolidSharp, CookieBiteIconThin as CookieBiteIconThinSharp } from "../static/sharp/c.js";
import { CookieBiteIconLight as CookieBiteIconLightSharpDuotone, CookieBiteIconRegular as CookieBiteIconRegularSharpDuotone, CookieBiteIconSolid as CookieBiteIconSolidSharpDuotone, CookieBiteIconThin as CookieBiteIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CookieBiteIconLightClassic,
    "regular": CookieBiteIconRegularClassic,
    "solid": CookieBiteIconSolidClassic,
    "thin": CookieBiteIconThinClassic,
  },
  "duotone": {
    "default": CookieBiteIconDefaultDuotone,
    "light": CookieBiteIconLightDuotone,
    "regular": CookieBiteIconRegularDuotone,
    "thin": CookieBiteIconThinDuotone,
  },
  "sharp": {
    "light": CookieBiteIconLightSharp,
    "regular": CookieBiteIconRegularSharp,
    "solid": CookieBiteIconSolidSharp,
    "thin": CookieBiteIconThinSharp,
  },
  "sharp-duotone": {
    "light": CookieBiteIconLightSharpDuotone,
    "regular": CookieBiteIconRegularSharpDuotone,
    "solid": CookieBiteIconSolidSharpDuotone,
    "thin": CookieBiteIconThinSharpDuotone,
  },
};

export const CookieBiteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
