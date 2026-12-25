import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TurnRightIconLight as TurnRightIconLightClassic, TurnRightIconRegular as TurnRightIconRegularClassic, TurnRightIconSolid as TurnRightIconSolidClassic, TurnRightIconThin as TurnRightIconThinClassic } from "../static/classic/t.js";
import { TurnRightIconDefault as TurnRightIconDefaultDuotone, TurnRightIconLight as TurnRightIconLightDuotone, TurnRightIconRegular as TurnRightIconRegularDuotone, TurnRightIconThin as TurnRightIconThinDuotone } from "../static/duotone/t.js";
import { TurnRightIconLight as TurnRightIconLightSharp, TurnRightIconRegular as TurnRightIconRegularSharp, TurnRightIconSolid as TurnRightIconSolidSharp, TurnRightIconThin as TurnRightIconThinSharp } from "../static/sharp/t.js";
import { TurnRightIconLight as TurnRightIconLightSharpDuotone, TurnRightIconRegular as TurnRightIconRegularSharpDuotone, TurnRightIconSolid as TurnRightIconSolidSharpDuotone, TurnRightIconThin as TurnRightIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TurnRightIconLightClassic,
    "regular": TurnRightIconRegularClassic,
    "solid": TurnRightIconSolidClassic,
    "thin": TurnRightIconThinClassic,
  },
  "duotone": {
    "default": TurnRightIconDefaultDuotone,
    "light": TurnRightIconLightDuotone,
    "regular": TurnRightIconRegularDuotone,
    "thin": TurnRightIconThinDuotone,
  },
  "sharp": {
    "light": TurnRightIconLightSharp,
    "regular": TurnRightIconRegularSharp,
    "solid": TurnRightIconSolidSharp,
    "thin": TurnRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": TurnRightIconLightSharpDuotone,
    "regular": TurnRightIconRegularSharpDuotone,
    "solid": TurnRightIconSolidSharpDuotone,
    "thin": TurnRightIconThinSharpDuotone,
  },
};

export const TurnRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
