import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideGogglesIconLight as HeadSideGogglesIconLightClassic, HeadSideGogglesIconRegular as HeadSideGogglesIconRegularClassic, HeadSideGogglesIconSolid as HeadSideGogglesIconSolidClassic, HeadSideGogglesIconThin as HeadSideGogglesIconThinClassic } from "../static/classic/h.js";
import { HeadSideGogglesIconDefault as HeadSideGogglesIconDefaultDuotone, HeadSideGogglesIconLight as HeadSideGogglesIconLightDuotone, HeadSideGogglesIconRegular as HeadSideGogglesIconRegularDuotone, HeadSideGogglesIconThin as HeadSideGogglesIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideGogglesIconLight as HeadSideGogglesIconLightSharp, HeadSideGogglesIconRegular as HeadSideGogglesIconRegularSharp, HeadSideGogglesIconSolid as HeadSideGogglesIconSolidSharp, HeadSideGogglesIconThin as HeadSideGogglesIconThinSharp } from "../static/sharp/h.js";
import { HeadSideGogglesIconLight as HeadSideGogglesIconLightSharpDuotone, HeadSideGogglesIconRegular as HeadSideGogglesIconRegularSharpDuotone, HeadSideGogglesIconSolid as HeadSideGogglesIconSolidSharpDuotone, HeadSideGogglesIconThin as HeadSideGogglesIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideGogglesIconLightClassic,
    "regular": HeadSideGogglesIconRegularClassic,
    "solid": HeadSideGogglesIconSolidClassic,
    "thin": HeadSideGogglesIconThinClassic,
  },
  "duotone": {
    "default": HeadSideGogglesIconDefaultDuotone,
    "light": HeadSideGogglesIconLightDuotone,
    "regular": HeadSideGogglesIconRegularDuotone,
    "thin": HeadSideGogglesIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideGogglesIconLightSharp,
    "regular": HeadSideGogglesIconRegularSharp,
    "solid": HeadSideGogglesIconSolidSharp,
    "thin": HeadSideGogglesIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideGogglesIconLightSharpDuotone,
    "regular": HeadSideGogglesIconRegularSharpDuotone,
    "solid": HeadSideGogglesIconSolidSharpDuotone,
    "thin": HeadSideGogglesIconThinSharpDuotone,
  },
};

export const HeadSideGogglesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
