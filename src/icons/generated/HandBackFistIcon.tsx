import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandBackFistIconLight as HandBackFistIconLightClassic, HandBackFistIconRegular as HandBackFistIconRegularClassic, HandBackFistIconSolid as HandBackFistIconSolidClassic, HandBackFistIconThin as HandBackFistIconThinClassic } from "../static/classic/h.js";
import { HandBackFistIconDefault as HandBackFistIconDefaultDuotone, HandBackFistIconLight as HandBackFistIconLightDuotone, HandBackFistIconRegular as HandBackFistIconRegularDuotone, HandBackFistIconThin as HandBackFistIconThinDuotone } from "../static/duotone/h.js";
import { HandBackFistIconLight as HandBackFistIconLightSharp, HandBackFistIconRegular as HandBackFistIconRegularSharp, HandBackFistIconSolid as HandBackFistIconSolidSharp, HandBackFistIconThin as HandBackFistIconThinSharp } from "../static/sharp/h.js";
import { HandBackFistIconLight as HandBackFistIconLightSharpDuotone, HandBackFistIconRegular as HandBackFistIconRegularSharpDuotone, HandBackFistIconSolid as HandBackFistIconSolidSharpDuotone, HandBackFistIconThin as HandBackFistIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandBackFistIconLightClassic,
    "regular": HandBackFistIconRegularClassic,
    "solid": HandBackFistIconSolidClassic,
    "thin": HandBackFistIconThinClassic,
  },
  "duotone": {
    "default": HandBackFistIconDefaultDuotone,
    "light": HandBackFistIconLightDuotone,
    "regular": HandBackFistIconRegularDuotone,
    "thin": HandBackFistIconThinDuotone,
  },
  "sharp": {
    "light": HandBackFistIconLightSharp,
    "regular": HandBackFistIconRegularSharp,
    "solid": HandBackFistIconSolidSharp,
    "thin": HandBackFistIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandBackFistIconLightSharpDuotone,
    "regular": HandBackFistIconRegularSharpDuotone,
    "solid": HandBackFistIconSolidSharpDuotone,
    "thin": HandBackFistIconThinSharpDuotone,
  },
};

export const HandBackFistIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
