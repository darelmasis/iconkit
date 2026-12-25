import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CrowIconLight as CrowIconLightClassic, CrowIconRegular as CrowIconRegularClassic, CrowIconSolid as CrowIconSolidClassic, CrowIconThin as CrowIconThinClassic } from "../static/classic/c.js";
import { CrowIconDefault as CrowIconDefaultDuotone, CrowIconLight as CrowIconLightDuotone, CrowIconRegular as CrowIconRegularDuotone, CrowIconThin as CrowIconThinDuotone } from "../static/duotone/c.js";
import { CrowIconLight as CrowIconLightSharp, CrowIconRegular as CrowIconRegularSharp, CrowIconSolid as CrowIconSolidSharp, CrowIconThin as CrowIconThinSharp } from "../static/sharp/c.js";
import { CrowIconLight as CrowIconLightSharpDuotone, CrowIconRegular as CrowIconRegularSharpDuotone, CrowIconSolid as CrowIconSolidSharpDuotone, CrowIconThin as CrowIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CrowIconLightClassic,
    "regular": CrowIconRegularClassic,
    "solid": CrowIconSolidClassic,
    "thin": CrowIconThinClassic,
  },
  "duotone": {
    "default": CrowIconDefaultDuotone,
    "light": CrowIconLightDuotone,
    "regular": CrowIconRegularDuotone,
    "thin": CrowIconThinDuotone,
  },
  "sharp": {
    "light": CrowIconLightSharp,
    "regular": CrowIconRegularSharp,
    "solid": CrowIconSolidSharp,
    "thin": CrowIconThinSharp,
  },
  "sharp-duotone": {
    "light": CrowIconLightSharpDuotone,
    "regular": CrowIconRegularSharpDuotone,
    "solid": CrowIconSolidSharpDuotone,
    "thin": CrowIconThinSharpDuotone,
  },
};

export const CrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
