import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartsIconLight as HeartsIconLightClassic, HeartsIconRegular as HeartsIconRegularClassic, HeartsIconSolid as HeartsIconSolidClassic, HeartsIconThin as HeartsIconThinClassic } from "../static/classic/h.js";
import { HeartsIconDefault as HeartsIconDefaultDuotone, HeartsIconLight as HeartsIconLightDuotone, HeartsIconRegular as HeartsIconRegularDuotone, HeartsIconThin as HeartsIconThinDuotone } from "../static/duotone/h.js";
import { HeartsIconLight as HeartsIconLightSharp, HeartsIconRegular as HeartsIconRegularSharp, HeartsIconSolid as HeartsIconSolidSharp, HeartsIconThin as HeartsIconThinSharp } from "../static/sharp/h.js";
import { HeartsIconLight as HeartsIconLightSharpDuotone, HeartsIconRegular as HeartsIconRegularSharpDuotone, HeartsIconSolid as HeartsIconSolidSharpDuotone, HeartsIconThin as HeartsIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartsIconLightClassic,
    "regular": HeartsIconRegularClassic,
    "solid": HeartsIconSolidClassic,
    "thin": HeartsIconThinClassic,
  },
  "duotone": {
    "default": HeartsIconDefaultDuotone,
    "light": HeartsIconLightDuotone,
    "regular": HeartsIconRegularDuotone,
    "thin": HeartsIconThinDuotone,
  },
  "sharp": {
    "light": HeartsIconLightSharp,
    "regular": HeartsIconRegularSharp,
    "solid": HeartsIconSolidSharp,
    "thin": HeartsIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartsIconLightSharpDuotone,
    "regular": HeartsIconRegularSharpDuotone,
    "solid": HeartsIconSolidSharpDuotone,
    "thin": HeartsIconThinSharpDuotone,
  },
};

export const HeartsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
