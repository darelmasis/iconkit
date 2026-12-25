import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TurnLeftIconLight as TurnLeftIconLightClassic, TurnLeftIconRegular as TurnLeftIconRegularClassic, TurnLeftIconSolid as TurnLeftIconSolidClassic, TurnLeftIconThin as TurnLeftIconThinClassic } from "../static/classic/t.js";
import { TurnLeftIconDefault as TurnLeftIconDefaultDuotone, TurnLeftIconLight as TurnLeftIconLightDuotone, TurnLeftIconRegular as TurnLeftIconRegularDuotone, TurnLeftIconThin as TurnLeftIconThinDuotone } from "../static/duotone/t.js";
import { TurnLeftIconLight as TurnLeftIconLightSharp, TurnLeftIconRegular as TurnLeftIconRegularSharp, TurnLeftIconSolid as TurnLeftIconSolidSharp, TurnLeftIconThin as TurnLeftIconThinSharp } from "../static/sharp/t.js";
import { TurnLeftIconLight as TurnLeftIconLightSharpDuotone, TurnLeftIconRegular as TurnLeftIconRegularSharpDuotone, TurnLeftIconSolid as TurnLeftIconSolidSharpDuotone, TurnLeftIconThin as TurnLeftIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TurnLeftIconLightClassic,
    "regular": TurnLeftIconRegularClassic,
    "solid": TurnLeftIconSolidClassic,
    "thin": TurnLeftIconThinClassic,
  },
  "duotone": {
    "default": TurnLeftIconDefaultDuotone,
    "light": TurnLeftIconLightDuotone,
    "regular": TurnLeftIconRegularDuotone,
    "thin": TurnLeftIconThinDuotone,
  },
  "sharp": {
    "light": TurnLeftIconLightSharp,
    "regular": TurnLeftIconRegularSharp,
    "solid": TurnLeftIconSolidSharp,
    "thin": TurnLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": TurnLeftIconLightSharpDuotone,
    "regular": TurnLeftIconRegularSharpDuotone,
    "solid": TurnLeftIconSolidSharpDuotone,
    "thin": TurnLeftIconThinSharpDuotone,
  },
};

export const TurnLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
