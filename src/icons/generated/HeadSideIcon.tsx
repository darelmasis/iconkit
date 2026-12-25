import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideIconLight as HeadSideIconLightClassic, HeadSideIconRegular as HeadSideIconRegularClassic, HeadSideIconSolid as HeadSideIconSolidClassic, HeadSideIconThin as HeadSideIconThinClassic } from "../static/classic/h.js";
import { HeadSideIconDefault as HeadSideIconDefaultDuotone, HeadSideIconLight as HeadSideIconLightDuotone, HeadSideIconRegular as HeadSideIconRegularDuotone, HeadSideIconThin as HeadSideIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideIconLight as HeadSideIconLightSharp, HeadSideIconRegular as HeadSideIconRegularSharp, HeadSideIconSolid as HeadSideIconSolidSharp, HeadSideIconThin as HeadSideIconThinSharp } from "../static/sharp/h.js";
import { HeadSideIconLight as HeadSideIconLightSharpDuotone, HeadSideIconRegular as HeadSideIconRegularSharpDuotone, HeadSideIconSolid as HeadSideIconSolidSharpDuotone, HeadSideIconThin as HeadSideIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideIconLightClassic,
    "regular": HeadSideIconRegularClassic,
    "solid": HeadSideIconSolidClassic,
    "thin": HeadSideIconThinClassic,
  },
  "duotone": {
    "default": HeadSideIconDefaultDuotone,
    "light": HeadSideIconLightDuotone,
    "regular": HeadSideIconRegularDuotone,
    "thin": HeadSideIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideIconLightSharp,
    "regular": HeadSideIconRegularSharp,
    "solid": HeadSideIconSolidSharp,
    "thin": HeadSideIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideIconLightSharpDuotone,
    "regular": HeadSideIconRegularSharpDuotone,
    "solid": HeadSideIconSolidSharpDuotone,
    "thin": HeadSideIconThinSharpDuotone,
  },
};

export const HeadSideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
