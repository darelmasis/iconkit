import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClonePlusIconLight as ClonePlusIconLightClassic, ClonePlusIconRegular as ClonePlusIconRegularClassic, ClonePlusIconSolid as ClonePlusIconSolidClassic, ClonePlusIconThin as ClonePlusIconThinClassic } from "../static/classic/c.js";
import { ClonePlusIconDefault as ClonePlusIconDefaultDuotone, ClonePlusIconLight as ClonePlusIconLightDuotone, ClonePlusIconRegular as ClonePlusIconRegularDuotone, ClonePlusIconThin as ClonePlusIconThinDuotone } from "../static/duotone/c.js";
import { ClonePlusIconLight as ClonePlusIconLightSharp, ClonePlusIconRegular as ClonePlusIconRegularSharp, ClonePlusIconSolid as ClonePlusIconSolidSharp, ClonePlusIconThin as ClonePlusIconThinSharp } from "../static/sharp/c.js";
import { ClonePlusIconLight as ClonePlusIconLightSharpDuotone, ClonePlusIconRegular as ClonePlusIconRegularSharpDuotone, ClonePlusIconSolid as ClonePlusIconSolidSharpDuotone, ClonePlusIconThin as ClonePlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClonePlusIconLightClassic,
    "regular": ClonePlusIconRegularClassic,
    "solid": ClonePlusIconSolidClassic,
    "thin": ClonePlusIconThinClassic,
  },
  "duotone": {
    "default": ClonePlusIconDefaultDuotone,
    "light": ClonePlusIconLightDuotone,
    "regular": ClonePlusIconRegularDuotone,
    "thin": ClonePlusIconThinDuotone,
  },
  "sharp": {
    "light": ClonePlusIconLightSharp,
    "regular": ClonePlusIconRegularSharp,
    "solid": ClonePlusIconSolidSharp,
    "thin": ClonePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClonePlusIconLightSharpDuotone,
    "regular": ClonePlusIconRegularSharpDuotone,
    "solid": ClonePlusIconSolidSharpDuotone,
    "thin": ClonePlusIconThinSharpDuotone,
  },
};

export const ClonePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
