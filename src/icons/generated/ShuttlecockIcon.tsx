import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShuttlecockIconLight as ShuttlecockIconLightClassic, ShuttlecockIconRegular as ShuttlecockIconRegularClassic, ShuttlecockIconSolid as ShuttlecockIconSolidClassic, ShuttlecockIconThin as ShuttlecockIconThinClassic } from "../static/classic/s.js";
import { ShuttlecockIconDefault as ShuttlecockIconDefaultDuotone, ShuttlecockIconLight as ShuttlecockIconLightDuotone, ShuttlecockIconRegular as ShuttlecockIconRegularDuotone, ShuttlecockIconThin as ShuttlecockIconThinDuotone } from "../static/duotone/s.js";
import { ShuttlecockIconLight as ShuttlecockIconLightSharp, ShuttlecockIconRegular as ShuttlecockIconRegularSharp, ShuttlecockIconSolid as ShuttlecockIconSolidSharp, ShuttlecockIconThin as ShuttlecockIconThinSharp } from "../static/sharp/s.js";
import { ShuttlecockIconLight as ShuttlecockIconLightSharpDuotone, ShuttlecockIconRegular as ShuttlecockIconRegularSharpDuotone, ShuttlecockIconSolid as ShuttlecockIconSolidSharpDuotone, ShuttlecockIconThin as ShuttlecockIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShuttlecockIconLightClassic,
    "regular": ShuttlecockIconRegularClassic,
    "solid": ShuttlecockIconSolidClassic,
    "thin": ShuttlecockIconThinClassic,
  },
  "duotone": {
    "default": ShuttlecockIconDefaultDuotone,
    "light": ShuttlecockIconLightDuotone,
    "regular": ShuttlecockIconRegularDuotone,
    "thin": ShuttlecockIconThinDuotone,
  },
  "sharp": {
    "light": ShuttlecockIconLightSharp,
    "regular": ShuttlecockIconRegularSharp,
    "solid": ShuttlecockIconSolidSharp,
    "thin": ShuttlecockIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShuttlecockIconLightSharpDuotone,
    "regular": ShuttlecockIconRegularSharpDuotone,
    "solid": ShuttlecockIconSolidSharpDuotone,
    "thin": ShuttlecockIconThinSharpDuotone,
  },
};

export const ShuttlecockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
