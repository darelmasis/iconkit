import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TurnLeftDownIconLight as TurnLeftDownIconLightClassic, TurnLeftDownIconRegular as TurnLeftDownIconRegularClassic, TurnLeftDownIconSolid as TurnLeftDownIconSolidClassic, TurnLeftDownIconThin as TurnLeftDownIconThinClassic } from "../static/classic/t.js";
import { TurnLeftDownIconDefault as TurnLeftDownIconDefaultDuotone, TurnLeftDownIconLight as TurnLeftDownIconLightDuotone, TurnLeftDownIconRegular as TurnLeftDownIconRegularDuotone, TurnLeftDownIconThin as TurnLeftDownIconThinDuotone } from "../static/duotone/t.js";
import { TurnLeftDownIconLight as TurnLeftDownIconLightSharp, TurnLeftDownIconRegular as TurnLeftDownIconRegularSharp, TurnLeftDownIconSolid as TurnLeftDownIconSolidSharp, TurnLeftDownIconThin as TurnLeftDownIconThinSharp } from "../static/sharp/t.js";
import { TurnLeftDownIconLight as TurnLeftDownIconLightSharpDuotone, TurnLeftDownIconRegular as TurnLeftDownIconRegularSharpDuotone, TurnLeftDownIconSolid as TurnLeftDownIconSolidSharpDuotone, TurnLeftDownIconThin as TurnLeftDownIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TurnLeftDownIconLightClassic,
    "regular": TurnLeftDownIconRegularClassic,
    "solid": TurnLeftDownIconSolidClassic,
    "thin": TurnLeftDownIconThinClassic,
  },
  "duotone": {
    "default": TurnLeftDownIconDefaultDuotone,
    "light": TurnLeftDownIconLightDuotone,
    "regular": TurnLeftDownIconRegularDuotone,
    "thin": TurnLeftDownIconThinDuotone,
  },
  "sharp": {
    "light": TurnLeftDownIconLightSharp,
    "regular": TurnLeftDownIconRegularSharp,
    "solid": TurnLeftDownIconSolidSharp,
    "thin": TurnLeftDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": TurnLeftDownIconLightSharpDuotone,
    "regular": TurnLeftDownIconRegularSharpDuotone,
    "solid": TurnLeftDownIconSolidSharpDuotone,
    "thin": TurnLeftDownIconThinSharpDuotone,
  },
};

export const TurnLeftDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
