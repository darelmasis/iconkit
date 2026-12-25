import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IntersectionIconLight as IntersectionIconLightClassic, IntersectionIconRegular as IntersectionIconRegularClassic, IntersectionIconSolid as IntersectionIconSolidClassic, IntersectionIconThin as IntersectionIconThinClassic } from "../static/classic/i.js";
import { IntersectionIconLight as IntersectionIconLightDuotone, IntersectionIconRegular as IntersectionIconRegularDuotone, IntersectionIconThin as IntersectionIconThinDuotone } from "../static/duotone/i.js";
import { IntersectionIconLight as IntersectionIconLightSharp, IntersectionIconRegular as IntersectionIconRegularSharp, IntersectionIconSolid as IntersectionIconSolidSharp, IntersectionIconThin as IntersectionIconThinSharp } from "../static/sharp/i.js";
import { IntersectionIconLight as IntersectionIconLightSharpDuotone, IntersectionIconRegular as IntersectionIconRegularSharpDuotone, IntersectionIconThin as IntersectionIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IntersectionIconLightClassic,
    "regular": IntersectionIconRegularClassic,
    "solid": IntersectionIconSolidClassic,
    "thin": IntersectionIconThinClassic,
  },
  "duotone": {
    "light": IntersectionIconLightDuotone,
    "regular": IntersectionIconRegularDuotone,
    "thin": IntersectionIconThinDuotone,
  },
  "sharp": {
    "light": IntersectionIconLightSharp,
    "regular": IntersectionIconRegularSharp,
    "solid": IntersectionIconSolidSharp,
    "thin": IntersectionIconThinSharp,
  },
  "sharp-duotone": {
    "light": IntersectionIconLightSharpDuotone,
    "regular": IntersectionIconRegularSharpDuotone,
    "thin": IntersectionIconThinSharpDuotone,
  },
};

export const IntersectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
