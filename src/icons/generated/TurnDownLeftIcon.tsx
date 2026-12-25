import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TurnDownLeftIconLight as TurnDownLeftIconLightClassic, TurnDownLeftIconRegular as TurnDownLeftIconRegularClassic, TurnDownLeftIconSolid as TurnDownLeftIconSolidClassic, TurnDownLeftIconThin as TurnDownLeftIconThinClassic } from "../static/classic/t.js";
import { TurnDownLeftIconDefault as TurnDownLeftIconDefaultDuotone, TurnDownLeftIconLight as TurnDownLeftIconLightDuotone, TurnDownLeftIconRegular as TurnDownLeftIconRegularDuotone, TurnDownLeftIconThin as TurnDownLeftIconThinDuotone } from "../static/duotone/t.js";
import { TurnDownLeftIconLight as TurnDownLeftIconLightSharp, TurnDownLeftIconRegular as TurnDownLeftIconRegularSharp, TurnDownLeftIconSolid as TurnDownLeftIconSolidSharp, TurnDownLeftIconThin as TurnDownLeftIconThinSharp } from "../static/sharp/t.js";
import { TurnDownLeftIconLight as TurnDownLeftIconLightSharpDuotone, TurnDownLeftIconRegular as TurnDownLeftIconRegularSharpDuotone, TurnDownLeftIconSolid as TurnDownLeftIconSolidSharpDuotone, TurnDownLeftIconThin as TurnDownLeftIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TurnDownLeftIconLightClassic,
    "regular": TurnDownLeftIconRegularClassic,
    "solid": TurnDownLeftIconSolidClassic,
    "thin": TurnDownLeftIconThinClassic,
  },
  "duotone": {
    "default": TurnDownLeftIconDefaultDuotone,
    "light": TurnDownLeftIconLightDuotone,
    "regular": TurnDownLeftIconRegularDuotone,
    "thin": TurnDownLeftIconThinDuotone,
  },
  "sharp": {
    "light": TurnDownLeftIconLightSharp,
    "regular": TurnDownLeftIconRegularSharp,
    "solid": TurnDownLeftIconSolidSharp,
    "thin": TurnDownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": TurnDownLeftIconLightSharpDuotone,
    "regular": TurnDownLeftIconRegularSharpDuotone,
    "solid": TurnDownLeftIconSolidSharpDuotone,
    "thin": TurnDownLeftIconThinSharpDuotone,
  },
};

export const TurnDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
