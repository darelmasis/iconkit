import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EIconLight as EIconLightClassic, EIconRegular as EIconRegularClassic, EIconSolid as EIconSolidClassic, EIconThin as EIconThinClassic } from "../static/classic/e.js";
import { EIconLight as EIconLightDuotone, EIconRegular as EIconRegularDuotone, EIconThin as EIconThinDuotone } from "../static/duotone/e.js";
import { EIconLight as EIconLightSharp, EIconRegular as EIconRegularSharp, EIconSolid as EIconSolidSharp, EIconThin as EIconThinSharp } from "../static/sharp/e.js";
import { EIconLight as EIconLightSharpDuotone, EIconRegular as EIconRegularSharpDuotone, EIconThin as EIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EIconLightClassic,
    "regular": EIconRegularClassic,
    "solid": EIconSolidClassic,
    "thin": EIconThinClassic,
  },
  "duotone": {
    "light": EIconLightDuotone,
    "regular": EIconRegularDuotone,
    "thin": EIconThinDuotone,
  },
  "sharp": {
    "light": EIconLightSharp,
    "regular": EIconRegularSharp,
    "solid": EIconSolidSharp,
    "thin": EIconThinSharp,
  },
  "sharp-duotone": {
    "light": EIconLightSharpDuotone,
    "regular": EIconRegularSharpDuotone,
    "thin": EIconThinSharpDuotone,
  },
};

export const EIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
