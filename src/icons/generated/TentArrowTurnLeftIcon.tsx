import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TentArrowTurnLeftIconLight as TentArrowTurnLeftIconLightClassic, TentArrowTurnLeftIconRegular as TentArrowTurnLeftIconRegularClassic, TentArrowTurnLeftIconSolid as TentArrowTurnLeftIconSolidClassic, TentArrowTurnLeftIconThin as TentArrowTurnLeftIconThinClassic } from "../static/classic/t.js";
import { TentArrowTurnLeftIconDefault as TentArrowTurnLeftIconDefaultDuotone, TentArrowTurnLeftIconLight as TentArrowTurnLeftIconLightDuotone, TentArrowTurnLeftIconRegular as TentArrowTurnLeftIconRegularDuotone, TentArrowTurnLeftIconThin as TentArrowTurnLeftIconThinDuotone } from "../static/duotone/t.js";
import { TentArrowTurnLeftIconLight as TentArrowTurnLeftIconLightSharp, TentArrowTurnLeftIconRegular as TentArrowTurnLeftIconRegularSharp, TentArrowTurnLeftIconSolid as TentArrowTurnLeftIconSolidSharp, TentArrowTurnLeftIconThin as TentArrowTurnLeftIconThinSharp } from "../static/sharp/t.js";
import { TentArrowTurnLeftIconLight as TentArrowTurnLeftIconLightSharpDuotone, TentArrowTurnLeftIconRegular as TentArrowTurnLeftIconRegularSharpDuotone, TentArrowTurnLeftIconSolid as TentArrowTurnLeftIconSolidSharpDuotone, TentArrowTurnLeftIconThin as TentArrowTurnLeftIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TentArrowTurnLeftIconLightClassic,
    "regular": TentArrowTurnLeftIconRegularClassic,
    "solid": TentArrowTurnLeftIconSolidClassic,
    "thin": TentArrowTurnLeftIconThinClassic,
  },
  "duotone": {
    "default": TentArrowTurnLeftIconDefaultDuotone,
    "light": TentArrowTurnLeftIconLightDuotone,
    "regular": TentArrowTurnLeftIconRegularDuotone,
    "thin": TentArrowTurnLeftIconThinDuotone,
  },
  "sharp": {
    "light": TentArrowTurnLeftIconLightSharp,
    "regular": TentArrowTurnLeftIconRegularSharp,
    "solid": TentArrowTurnLeftIconSolidSharp,
    "thin": TentArrowTurnLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": TentArrowTurnLeftIconLightSharpDuotone,
    "regular": TentArrowTurnLeftIconRegularSharpDuotone,
    "solid": TentArrowTurnLeftIconSolidSharpDuotone,
    "thin": TentArrowTurnLeftIconThinSharpDuotone,
  },
};

export const TentArrowTurnLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
