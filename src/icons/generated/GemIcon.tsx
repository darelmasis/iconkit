import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GemIconLight as GemIconLightClassic, GemIconRegular as GemIconRegularClassic, GemIconSolid as GemIconSolidClassic, GemIconThin as GemIconThinClassic } from "../static/classic/g.js";
import { GemIconDefault as GemIconDefaultDuotone, GemIconLight as GemIconLightDuotone, GemIconRegular as GemIconRegularDuotone, GemIconThin as GemIconThinDuotone } from "../static/duotone/g.js";
import { GemIconLight as GemIconLightSharp, GemIconRegular as GemIconRegularSharp, GemIconSolid as GemIconSolidSharp, GemIconThin as GemIconThinSharp } from "../static/sharp/g.js";
import { GemIconLight as GemIconLightSharpDuotone, GemIconRegular as GemIconRegularSharpDuotone, GemIconSolid as GemIconSolidSharpDuotone, GemIconThin as GemIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GemIconLightClassic,
    "regular": GemIconRegularClassic,
    "solid": GemIconSolidClassic,
    "thin": GemIconThinClassic,
  },
  "duotone": {
    "default": GemIconDefaultDuotone,
    "light": GemIconLightDuotone,
    "regular": GemIconRegularDuotone,
    "thin": GemIconThinDuotone,
  },
  "sharp": {
    "light": GemIconLightSharp,
    "regular": GemIconRegularSharp,
    "solid": GemIconSolidSharp,
    "thin": GemIconThinSharp,
  },
  "sharp-duotone": {
    "light": GemIconLightSharpDuotone,
    "regular": GemIconRegularSharpDuotone,
    "solid": GemIconSolidSharpDuotone,
    "thin": GemIconThinSharpDuotone,
  },
};

export const GemIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
