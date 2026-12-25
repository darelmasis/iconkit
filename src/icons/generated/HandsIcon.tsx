import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsIconLight as HandsIconLightClassic, HandsIconRegular as HandsIconRegularClassic, HandsIconSolid as HandsIconSolidClassic, HandsIconThin as HandsIconThinClassic } from "../static/classic/h.js";
import { HandsIconDefault as HandsIconDefaultDuotone, HandsIconLight as HandsIconLightDuotone, HandsIconRegular as HandsIconRegularDuotone, HandsIconThin as HandsIconThinDuotone } from "../static/duotone/h.js";
import { HandsIconLight as HandsIconLightSharp, HandsIconRegular as HandsIconRegularSharp, HandsIconSolid as HandsIconSolidSharp, HandsIconThin as HandsIconThinSharp } from "../static/sharp/h.js";
import { HandsIconLight as HandsIconLightSharpDuotone, HandsIconRegular as HandsIconRegularSharpDuotone, HandsIconSolid as HandsIconSolidSharpDuotone, HandsIconThin as HandsIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsIconLightClassic,
    "regular": HandsIconRegularClassic,
    "solid": HandsIconSolidClassic,
    "thin": HandsIconThinClassic,
  },
  "duotone": {
    "default": HandsIconDefaultDuotone,
    "light": HandsIconLightDuotone,
    "regular": HandsIconRegularDuotone,
    "thin": HandsIconThinDuotone,
  },
  "sharp": {
    "light": HandsIconLightSharp,
    "regular": HandsIconRegularSharp,
    "solid": HandsIconSolidSharp,
    "thin": HandsIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsIconLightSharpDuotone,
    "regular": HandsIconRegularSharpDuotone,
    "solid": HandsIconSolidSharpDuotone,
    "thin": HandsIconThinSharpDuotone,
  },
};

export const HandsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
