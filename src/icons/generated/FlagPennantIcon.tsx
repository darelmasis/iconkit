import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlagPennantIconLight as FlagPennantIconLightClassic, FlagPennantIconRegular as FlagPennantIconRegularClassic, FlagPennantIconSolid as FlagPennantIconSolidClassic, FlagPennantIconThin as FlagPennantIconThinClassic } from "../static/classic/f.js";
import { FlagPennantIconDefault as FlagPennantIconDefaultDuotone, FlagPennantIconLight as FlagPennantIconLightDuotone, FlagPennantIconRegular as FlagPennantIconRegularDuotone, FlagPennantIconThin as FlagPennantIconThinDuotone } from "../static/duotone/f.js";
import { FlagPennantIconLight as FlagPennantIconLightSharp, FlagPennantIconRegular as FlagPennantIconRegularSharp, FlagPennantIconSolid as FlagPennantIconSolidSharp, FlagPennantIconThin as FlagPennantIconThinSharp } from "../static/sharp/f.js";
import { FlagPennantIconLight as FlagPennantIconLightSharpDuotone, FlagPennantIconRegular as FlagPennantIconRegularSharpDuotone, FlagPennantIconSolid as FlagPennantIconSolidSharpDuotone, FlagPennantIconThin as FlagPennantIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlagPennantIconLightClassic,
    "regular": FlagPennantIconRegularClassic,
    "solid": FlagPennantIconSolidClassic,
    "thin": FlagPennantIconThinClassic,
  },
  "duotone": {
    "default": FlagPennantIconDefaultDuotone,
    "light": FlagPennantIconLightDuotone,
    "regular": FlagPennantIconRegularDuotone,
    "thin": FlagPennantIconThinDuotone,
  },
  "sharp": {
    "light": FlagPennantIconLightSharp,
    "regular": FlagPennantIconRegularSharp,
    "solid": FlagPennantIconSolidSharp,
    "thin": FlagPennantIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlagPennantIconLightSharpDuotone,
    "regular": FlagPennantIconRegularSharpDuotone,
    "solid": FlagPennantIconSolidSharpDuotone,
    "thin": FlagPennantIconThinSharpDuotone,
  },
};

export const FlagPennantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
