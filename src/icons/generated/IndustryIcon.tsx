import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IndustryIconLight as IndustryIconLightClassic, IndustryIconRegular as IndustryIconRegularClassic, IndustryIconSolid as IndustryIconSolidClassic, IndustryIconThin as IndustryIconThinClassic } from "../static/classic/i.js";
import { IndustryIconDefault as IndustryIconDefaultDuotone, IndustryIconLight as IndustryIconLightDuotone, IndustryIconRegular as IndustryIconRegularDuotone, IndustryIconThin as IndustryIconThinDuotone } from "../static/duotone/i.js";
import { IndustryIconLight as IndustryIconLightSharp, IndustryIconRegular as IndustryIconRegularSharp, IndustryIconSolid as IndustryIconSolidSharp, IndustryIconThin as IndustryIconThinSharp } from "../static/sharp/i.js";
import { IndustryIconLight as IndustryIconLightSharpDuotone, IndustryIconRegular as IndustryIconRegularSharpDuotone, IndustryIconSolid as IndustryIconSolidSharpDuotone, IndustryIconThin as IndustryIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IndustryIconLightClassic,
    "regular": IndustryIconRegularClassic,
    "solid": IndustryIconSolidClassic,
    "thin": IndustryIconThinClassic,
  },
  "duotone": {
    "default": IndustryIconDefaultDuotone,
    "light": IndustryIconLightDuotone,
    "regular": IndustryIconRegularDuotone,
    "thin": IndustryIconThinDuotone,
  },
  "sharp": {
    "light": IndustryIconLightSharp,
    "regular": IndustryIconRegularSharp,
    "solid": IndustryIconSolidSharp,
    "thin": IndustryIconThinSharp,
  },
  "sharp-duotone": {
    "light": IndustryIconLightSharpDuotone,
    "regular": IndustryIconRegularSharpDuotone,
    "solid": IndustryIconSolidSharpDuotone,
    "thin": IndustryIconThinSharpDuotone,
  },
};

export const IndustryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
