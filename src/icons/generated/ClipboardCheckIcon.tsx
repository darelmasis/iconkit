import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClipboardCheckIconLight as ClipboardCheckIconLightClassic, ClipboardCheckIconRegular as ClipboardCheckIconRegularClassic, ClipboardCheckIconSolid as ClipboardCheckIconSolidClassic, ClipboardCheckIconThin as ClipboardCheckIconThinClassic } from "../static/classic/c.js";
import { ClipboardCheckIconDefault as ClipboardCheckIconDefaultDuotone, ClipboardCheckIconLight as ClipboardCheckIconLightDuotone, ClipboardCheckIconRegular as ClipboardCheckIconRegularDuotone, ClipboardCheckIconThin as ClipboardCheckIconThinDuotone } from "../static/duotone/c.js";
import { ClipboardCheckIconLight as ClipboardCheckIconLightSharp, ClipboardCheckIconRegular as ClipboardCheckIconRegularSharp, ClipboardCheckIconSolid as ClipboardCheckIconSolidSharp, ClipboardCheckIconThin as ClipboardCheckIconThinSharp } from "../static/sharp/c.js";
import { ClipboardCheckIconLight as ClipboardCheckIconLightSharpDuotone, ClipboardCheckIconRegular as ClipboardCheckIconRegularSharpDuotone, ClipboardCheckIconSolid as ClipboardCheckIconSolidSharpDuotone, ClipboardCheckIconThin as ClipboardCheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { ClipboardCheckIconDuoSemibold as ClipboardCheckIconDuoSemiboldUtility, ClipboardCheckIconFillSemibold as ClipboardCheckIconFillSemiboldUtility, ClipboardCheckIconSemibold as ClipboardCheckIconSemiboldUtility } from "../static/utility/c.js";
import { ClipboardCheckIconSemibold as ClipboardCheckIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClipboardCheckIconLightClassic,
    "regular": ClipboardCheckIconRegularClassic,
    "solid": ClipboardCheckIconSolidClassic,
    "thin": ClipboardCheckIconThinClassic,
  },
  "duotone": {
    "default": ClipboardCheckIconDefaultDuotone,
    "light": ClipboardCheckIconLightDuotone,
    "regular": ClipboardCheckIconRegularDuotone,
    "thin": ClipboardCheckIconThinDuotone,
  },
  "sharp": {
    "light": ClipboardCheckIconLightSharp,
    "regular": ClipboardCheckIconRegularSharp,
    "solid": ClipboardCheckIconSolidSharp,
    "thin": ClipboardCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClipboardCheckIconLightSharpDuotone,
    "regular": ClipboardCheckIconRegularSharpDuotone,
    "solid": ClipboardCheckIconSolidSharpDuotone,
    "thin": ClipboardCheckIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ClipboardCheckIconDuoSemiboldUtility,
    "fill-semibold": ClipboardCheckIconFillSemiboldUtility,
    "semibold": ClipboardCheckIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ClipboardCheckIconSemiboldWhiteboard,
  },
};

export const ClipboardCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
