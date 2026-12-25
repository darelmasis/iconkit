import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideBrainIconLight as HeadSideBrainIconLightClassic, HeadSideBrainIconRegular as HeadSideBrainIconRegularClassic, HeadSideBrainIconSolid as HeadSideBrainIconSolidClassic, HeadSideBrainIconThin as HeadSideBrainIconThinClassic } from "../static/classic/h.js";
import { HeadSideBrainIconDefault as HeadSideBrainIconDefaultDuotone, HeadSideBrainIconLight as HeadSideBrainIconLightDuotone, HeadSideBrainIconRegular as HeadSideBrainIconRegularDuotone, HeadSideBrainIconThin as HeadSideBrainIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideBrainIconLight as HeadSideBrainIconLightSharp, HeadSideBrainIconRegular as HeadSideBrainIconRegularSharp, HeadSideBrainIconSolid as HeadSideBrainIconSolidSharp, HeadSideBrainIconThin as HeadSideBrainIconThinSharp } from "../static/sharp/h.js";
import { HeadSideBrainIconLight as HeadSideBrainIconLightSharpDuotone, HeadSideBrainIconRegular as HeadSideBrainIconRegularSharpDuotone, HeadSideBrainIconSolid as HeadSideBrainIconSolidSharpDuotone, HeadSideBrainIconThin as HeadSideBrainIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideBrainIconLightClassic,
    "regular": HeadSideBrainIconRegularClassic,
    "solid": HeadSideBrainIconSolidClassic,
    "thin": HeadSideBrainIconThinClassic,
  },
  "duotone": {
    "default": HeadSideBrainIconDefaultDuotone,
    "light": HeadSideBrainIconLightDuotone,
    "regular": HeadSideBrainIconRegularDuotone,
    "thin": HeadSideBrainIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideBrainIconLightSharp,
    "regular": HeadSideBrainIconRegularSharp,
    "solid": HeadSideBrainIconSolidSharp,
    "thin": HeadSideBrainIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideBrainIconLightSharpDuotone,
    "regular": HeadSideBrainIconRegularSharpDuotone,
    "solid": HeadSideBrainIconSolidSharpDuotone,
    "thin": HeadSideBrainIconThinSharpDuotone,
  },
};

export const HeadSideBrainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
