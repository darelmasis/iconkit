import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideSpeakIconLight as HeadSideSpeakIconLightClassic, HeadSideSpeakIconRegular as HeadSideSpeakIconRegularClassic, HeadSideSpeakIconSolid as HeadSideSpeakIconSolidClassic, HeadSideSpeakIconThin as HeadSideSpeakIconThinClassic } from "../static/classic/h.js";
import { HeadSideSpeakIconDefault as HeadSideSpeakIconDefaultDuotone, HeadSideSpeakIconLight as HeadSideSpeakIconLightDuotone, HeadSideSpeakIconRegular as HeadSideSpeakIconRegularDuotone, HeadSideSpeakIconThin as HeadSideSpeakIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideSpeakIconLight as HeadSideSpeakIconLightSharp, HeadSideSpeakIconRegular as HeadSideSpeakIconRegularSharp, HeadSideSpeakIconSolid as HeadSideSpeakIconSolidSharp, HeadSideSpeakIconThin as HeadSideSpeakIconThinSharp } from "../static/sharp/h.js";
import { HeadSideSpeakIconLight as HeadSideSpeakIconLightSharpDuotone, HeadSideSpeakIconRegular as HeadSideSpeakIconRegularSharpDuotone, HeadSideSpeakIconSolid as HeadSideSpeakIconSolidSharpDuotone, HeadSideSpeakIconThin as HeadSideSpeakIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideSpeakIconLightClassic,
    "regular": HeadSideSpeakIconRegularClassic,
    "solid": HeadSideSpeakIconSolidClassic,
    "thin": HeadSideSpeakIconThinClassic,
  },
  "duotone": {
    "default": HeadSideSpeakIconDefaultDuotone,
    "light": HeadSideSpeakIconLightDuotone,
    "regular": HeadSideSpeakIconRegularDuotone,
    "thin": HeadSideSpeakIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideSpeakIconLightSharp,
    "regular": HeadSideSpeakIconRegularSharp,
    "solid": HeadSideSpeakIconSolidSharp,
    "thin": HeadSideSpeakIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideSpeakIconLightSharpDuotone,
    "regular": HeadSideSpeakIconRegularSharpDuotone,
    "solid": HeadSideSpeakIconSolidSharpDuotone,
    "thin": HeadSideSpeakIconThinSharpDuotone,
  },
};

export const HeadSideSpeakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
