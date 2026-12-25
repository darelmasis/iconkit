import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlagUsaIconLight as FlagUsaIconLightClassic, FlagUsaIconRegular as FlagUsaIconRegularClassic, FlagUsaIconSolid as FlagUsaIconSolidClassic, FlagUsaIconThin as FlagUsaIconThinClassic } from "../static/classic/f.js";
import { FlagUsaIconDefault as FlagUsaIconDefaultDuotone, FlagUsaIconLight as FlagUsaIconLightDuotone, FlagUsaIconRegular as FlagUsaIconRegularDuotone, FlagUsaIconThin as FlagUsaIconThinDuotone } from "../static/duotone/f.js";
import { FlagUsaIconLight as FlagUsaIconLightSharp, FlagUsaIconRegular as FlagUsaIconRegularSharp, FlagUsaIconSolid as FlagUsaIconSolidSharp, FlagUsaIconThin as FlagUsaIconThinSharp } from "../static/sharp/f.js";
import { FlagUsaIconLight as FlagUsaIconLightSharpDuotone, FlagUsaIconRegular as FlagUsaIconRegularSharpDuotone, FlagUsaIconSolid as FlagUsaIconSolidSharpDuotone, FlagUsaIconThin as FlagUsaIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlagUsaIconLightClassic,
    "regular": FlagUsaIconRegularClassic,
    "solid": FlagUsaIconSolidClassic,
    "thin": FlagUsaIconThinClassic,
  },
  "duotone": {
    "default": FlagUsaIconDefaultDuotone,
    "light": FlagUsaIconLightDuotone,
    "regular": FlagUsaIconRegularDuotone,
    "thin": FlagUsaIconThinDuotone,
  },
  "sharp": {
    "light": FlagUsaIconLightSharp,
    "regular": FlagUsaIconRegularSharp,
    "solid": FlagUsaIconSolidSharp,
    "thin": FlagUsaIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlagUsaIconLightSharpDuotone,
    "regular": FlagUsaIconRegularSharpDuotone,
    "solid": FlagUsaIconSolidSharpDuotone,
    "thin": FlagUsaIconThinSharpDuotone,
  },
};

export const FlagUsaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
