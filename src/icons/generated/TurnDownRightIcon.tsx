import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TurnDownRightIconLight as TurnDownRightIconLightClassic, TurnDownRightIconRegular as TurnDownRightIconRegularClassic, TurnDownRightIconSolid as TurnDownRightIconSolidClassic, TurnDownRightIconThin as TurnDownRightIconThinClassic } from "../static/classic/t.js";
import { TurnDownRightIconDefault as TurnDownRightIconDefaultDuotone, TurnDownRightIconLight as TurnDownRightIconLightDuotone, TurnDownRightIconRegular as TurnDownRightIconRegularDuotone, TurnDownRightIconThin as TurnDownRightIconThinDuotone } from "../static/duotone/t.js";
import { TurnDownRightIconLight as TurnDownRightIconLightSharp, TurnDownRightIconRegular as TurnDownRightIconRegularSharp, TurnDownRightIconSolid as TurnDownRightIconSolidSharp, TurnDownRightIconThin as TurnDownRightIconThinSharp } from "../static/sharp/t.js";
import { TurnDownRightIconLight as TurnDownRightIconLightSharpDuotone, TurnDownRightIconRegular as TurnDownRightIconRegularSharpDuotone, TurnDownRightIconSolid as TurnDownRightIconSolidSharpDuotone, TurnDownRightIconThin as TurnDownRightIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TurnDownRightIconLightClassic,
    "regular": TurnDownRightIconRegularClassic,
    "solid": TurnDownRightIconSolidClassic,
    "thin": TurnDownRightIconThinClassic,
  },
  "duotone": {
    "default": TurnDownRightIconDefaultDuotone,
    "light": TurnDownRightIconLightDuotone,
    "regular": TurnDownRightIconRegularDuotone,
    "thin": TurnDownRightIconThinDuotone,
  },
  "sharp": {
    "light": TurnDownRightIconLightSharp,
    "regular": TurnDownRightIconRegularSharp,
    "solid": TurnDownRightIconSolidSharp,
    "thin": TurnDownRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": TurnDownRightIconLightSharpDuotone,
    "regular": TurnDownRightIconRegularSharpDuotone,
    "solid": TurnDownRightIconSolidSharpDuotone,
    "thin": TurnDownRightIconThinSharpDuotone,
  },
};

export const TurnDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
