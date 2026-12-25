import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideMaskIconLight as HeadSideMaskIconLightClassic, HeadSideMaskIconRegular as HeadSideMaskIconRegularClassic, HeadSideMaskIconSolid as HeadSideMaskIconSolidClassic, HeadSideMaskIconThin as HeadSideMaskIconThinClassic } from "../static/classic/h.js";
import { HeadSideMaskIconDefault as HeadSideMaskIconDefaultDuotone, HeadSideMaskIconLight as HeadSideMaskIconLightDuotone, HeadSideMaskIconRegular as HeadSideMaskIconRegularDuotone, HeadSideMaskIconThin as HeadSideMaskIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideMaskIconLight as HeadSideMaskIconLightSharp, HeadSideMaskIconRegular as HeadSideMaskIconRegularSharp, HeadSideMaskIconSolid as HeadSideMaskIconSolidSharp, HeadSideMaskIconThin as HeadSideMaskIconThinSharp } from "../static/sharp/h.js";
import { HeadSideMaskIconLight as HeadSideMaskIconLightSharpDuotone, HeadSideMaskIconRegular as HeadSideMaskIconRegularSharpDuotone, HeadSideMaskIconSolid as HeadSideMaskIconSolidSharpDuotone, HeadSideMaskIconThin as HeadSideMaskIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideMaskIconLightClassic,
    "regular": HeadSideMaskIconRegularClassic,
    "solid": HeadSideMaskIconSolidClassic,
    "thin": HeadSideMaskIconThinClassic,
  },
  "duotone": {
    "default": HeadSideMaskIconDefaultDuotone,
    "light": HeadSideMaskIconLightDuotone,
    "regular": HeadSideMaskIconRegularDuotone,
    "thin": HeadSideMaskIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideMaskIconLightSharp,
    "regular": HeadSideMaskIconRegularSharp,
    "solid": HeadSideMaskIconSolidSharp,
    "thin": HeadSideMaskIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideMaskIconLightSharpDuotone,
    "regular": HeadSideMaskIconRegularSharpDuotone,
    "solid": HeadSideMaskIconSolidSharpDuotone,
    "thin": HeadSideMaskIconThinSharpDuotone,
  },
};

export const HeadSideMaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
