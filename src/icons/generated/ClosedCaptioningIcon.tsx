import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClosedCaptioningIconLight as ClosedCaptioningIconLightClassic, ClosedCaptioningIconRegular as ClosedCaptioningIconRegularClassic, ClosedCaptioningIconSolid as ClosedCaptioningIconSolidClassic, ClosedCaptioningIconThin as ClosedCaptioningIconThinClassic } from "../static/classic/c.js";
import { ClosedCaptioningIconDefault as ClosedCaptioningIconDefaultDuotone, ClosedCaptioningIconLight as ClosedCaptioningIconLightDuotone, ClosedCaptioningIconRegular as ClosedCaptioningIconRegularDuotone, ClosedCaptioningIconThin as ClosedCaptioningIconThinDuotone } from "../static/duotone/c.js";
import { ClosedCaptioningIconLight as ClosedCaptioningIconLightSharp, ClosedCaptioningIconRegular as ClosedCaptioningIconRegularSharp, ClosedCaptioningIconSolid as ClosedCaptioningIconSolidSharp, ClosedCaptioningIconThin as ClosedCaptioningIconThinSharp } from "../static/sharp/c.js";
import { ClosedCaptioningIconLight as ClosedCaptioningIconLightSharpDuotone, ClosedCaptioningIconRegular as ClosedCaptioningIconRegularSharpDuotone, ClosedCaptioningIconSolid as ClosedCaptioningIconSolidSharpDuotone, ClosedCaptioningIconThin as ClosedCaptioningIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { ClosedCaptioningIconDuoSemibold as ClosedCaptioningIconDuoSemiboldUtility, ClosedCaptioningIconFillSemibold as ClosedCaptioningIconFillSemiboldUtility, ClosedCaptioningIconSemibold as ClosedCaptioningIconSemiboldUtility } from "../static/utility/c.js";
import { ClosedCaptioningIconSemibold as ClosedCaptioningIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClosedCaptioningIconLightClassic,
    "regular": ClosedCaptioningIconRegularClassic,
    "solid": ClosedCaptioningIconSolidClassic,
    "thin": ClosedCaptioningIconThinClassic,
  },
  "duotone": {
    "default": ClosedCaptioningIconDefaultDuotone,
    "light": ClosedCaptioningIconLightDuotone,
    "regular": ClosedCaptioningIconRegularDuotone,
    "thin": ClosedCaptioningIconThinDuotone,
  },
  "sharp": {
    "light": ClosedCaptioningIconLightSharp,
    "regular": ClosedCaptioningIconRegularSharp,
    "solid": ClosedCaptioningIconSolidSharp,
    "thin": ClosedCaptioningIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClosedCaptioningIconLightSharpDuotone,
    "regular": ClosedCaptioningIconRegularSharpDuotone,
    "solid": ClosedCaptioningIconSolidSharpDuotone,
    "thin": ClosedCaptioningIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ClosedCaptioningIconDuoSemiboldUtility,
    "fill-semibold": ClosedCaptioningIconFillSemiboldUtility,
    "semibold": ClosedCaptioningIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ClosedCaptioningIconSemiboldWhiteboard,
  },
};

export const ClosedCaptioningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
