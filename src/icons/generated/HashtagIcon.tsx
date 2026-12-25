import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HashtagIconLight as HashtagIconLightClassic, HashtagIconRegular as HashtagIconRegularClassic, HashtagIconSolid as HashtagIconSolidClassic, HashtagIconThin as HashtagIconThinClassic } from "../static/classic/h.js";
import { HashtagIconDefault as HashtagIconDefaultDuotone, HashtagIconLight as HashtagIconLightDuotone, HashtagIconRegular as HashtagIconRegularDuotone, HashtagIconThin as HashtagIconThinDuotone } from "../static/duotone/h.js";
import { HashtagIconLight as HashtagIconLightSharp, HashtagIconRegular as HashtagIconRegularSharp, HashtagIconSolid as HashtagIconSolidSharp, HashtagIconThin as HashtagIconThinSharp } from "../static/sharp/h.js";
import { HashtagIconLight as HashtagIconLightSharpDuotone, HashtagIconRegular as HashtagIconRegularSharpDuotone, HashtagIconSolid as HashtagIconSolidSharpDuotone, HashtagIconThin as HashtagIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HashtagIconLightClassic,
    "regular": HashtagIconRegularClassic,
    "solid": HashtagIconSolidClassic,
    "thin": HashtagIconThinClassic,
  },
  "duotone": {
    "default": HashtagIconDefaultDuotone,
    "light": HashtagIconLightDuotone,
    "regular": HashtagIconRegularDuotone,
    "thin": HashtagIconThinDuotone,
  },
  "sharp": {
    "light": HashtagIconLightSharp,
    "regular": HashtagIconRegularSharp,
    "solid": HashtagIconSolidSharp,
    "thin": HashtagIconThinSharp,
  },
  "sharp-duotone": {
    "light": HashtagIconLightSharpDuotone,
    "regular": HashtagIconRegularSharpDuotone,
    "solid": HashtagIconSolidSharpDuotone,
    "thin": HashtagIconThinSharpDuotone,
  },
};

export const HashtagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
