import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TurnLeftUpIconLight as TurnLeftUpIconLightClassic, TurnLeftUpIconRegular as TurnLeftUpIconRegularClassic, TurnLeftUpIconSolid as TurnLeftUpIconSolidClassic, TurnLeftUpIconThin as TurnLeftUpIconThinClassic } from "../static/classic/t.js";
import { TurnLeftUpIconDefault as TurnLeftUpIconDefaultDuotone, TurnLeftUpIconLight as TurnLeftUpIconLightDuotone, TurnLeftUpIconRegular as TurnLeftUpIconRegularDuotone, TurnLeftUpIconThin as TurnLeftUpIconThinDuotone } from "../static/duotone/t.js";
import { TurnLeftUpIconLight as TurnLeftUpIconLightSharp, TurnLeftUpIconRegular as TurnLeftUpIconRegularSharp, TurnLeftUpIconSolid as TurnLeftUpIconSolidSharp, TurnLeftUpIconThin as TurnLeftUpIconThinSharp } from "../static/sharp/t.js";
import { TurnLeftUpIconLight as TurnLeftUpIconLightSharpDuotone, TurnLeftUpIconRegular as TurnLeftUpIconRegularSharpDuotone, TurnLeftUpIconSolid as TurnLeftUpIconSolidSharpDuotone, TurnLeftUpIconThin as TurnLeftUpIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TurnLeftUpIconLightClassic,
    "regular": TurnLeftUpIconRegularClassic,
    "solid": TurnLeftUpIconSolidClassic,
    "thin": TurnLeftUpIconThinClassic,
  },
  "duotone": {
    "default": TurnLeftUpIconDefaultDuotone,
    "light": TurnLeftUpIconLightDuotone,
    "regular": TurnLeftUpIconRegularDuotone,
    "thin": TurnLeftUpIconThinDuotone,
  },
  "sharp": {
    "light": TurnLeftUpIconLightSharp,
    "regular": TurnLeftUpIconRegularSharp,
    "solid": TurnLeftUpIconSolidSharp,
    "thin": TurnLeftUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": TurnLeftUpIconLightSharpDuotone,
    "regular": TurnLeftUpIconRegularSharpDuotone,
    "solid": TurnLeftUpIconSolidSharpDuotone,
    "thin": TurnLeftUpIconThinSharpDuotone,
  },
};

export const TurnLeftUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
