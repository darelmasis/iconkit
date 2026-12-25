import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideCoughIconLight as HeadSideCoughIconLightClassic, HeadSideCoughIconRegular as HeadSideCoughIconRegularClassic, HeadSideCoughIconSolid as HeadSideCoughIconSolidClassic, HeadSideCoughIconThin as HeadSideCoughIconThinClassic } from "../static/classic/h.js";
import { HeadSideCoughIconDefault as HeadSideCoughIconDefaultDuotone, HeadSideCoughIconLight as HeadSideCoughIconLightDuotone, HeadSideCoughIconRegular as HeadSideCoughIconRegularDuotone, HeadSideCoughIconThin as HeadSideCoughIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideCoughIconLight as HeadSideCoughIconLightSharp, HeadSideCoughIconRegular as HeadSideCoughIconRegularSharp, HeadSideCoughIconSolid as HeadSideCoughIconSolidSharp, HeadSideCoughIconThin as HeadSideCoughIconThinSharp } from "../static/sharp/h.js";
import { HeadSideCoughIconLight as HeadSideCoughIconLightSharpDuotone, HeadSideCoughIconRegular as HeadSideCoughIconRegularSharpDuotone, HeadSideCoughIconSolid as HeadSideCoughIconSolidSharpDuotone, HeadSideCoughIconThin as HeadSideCoughIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideCoughIconLightClassic,
    "regular": HeadSideCoughIconRegularClassic,
    "solid": HeadSideCoughIconSolidClassic,
    "thin": HeadSideCoughIconThinClassic,
  },
  "duotone": {
    "default": HeadSideCoughIconDefaultDuotone,
    "light": HeadSideCoughIconLightDuotone,
    "regular": HeadSideCoughIconRegularDuotone,
    "thin": HeadSideCoughIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideCoughIconLightSharp,
    "regular": HeadSideCoughIconRegularSharp,
    "solid": HeadSideCoughIconSolidSharp,
    "thin": HeadSideCoughIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideCoughIconLightSharpDuotone,
    "regular": HeadSideCoughIconRegularSharpDuotone,
    "solid": HeadSideCoughIconSolidSharpDuotone,
    "thin": HeadSideCoughIconThinSharpDuotone,
  },
};

export const HeadSideCoughIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
