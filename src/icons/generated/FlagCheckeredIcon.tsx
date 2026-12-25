import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlagCheckeredIconLight as FlagCheckeredIconLightClassic, FlagCheckeredIconRegular as FlagCheckeredIconRegularClassic, FlagCheckeredIconSolid as FlagCheckeredIconSolidClassic, FlagCheckeredIconThin as FlagCheckeredIconThinClassic } from "../static/classic/f.js";
import { FlagCheckeredIconDefault as FlagCheckeredIconDefaultDuotone, FlagCheckeredIconLight as FlagCheckeredIconLightDuotone, FlagCheckeredIconRegular as FlagCheckeredIconRegularDuotone, FlagCheckeredIconThin as FlagCheckeredIconThinDuotone } from "../static/duotone/f.js";
import { FlagCheckeredIconLight as FlagCheckeredIconLightSharp, FlagCheckeredIconRegular as FlagCheckeredIconRegularSharp, FlagCheckeredIconSolid as FlagCheckeredIconSolidSharp, FlagCheckeredIconThin as FlagCheckeredIconThinSharp } from "../static/sharp/f.js";
import { FlagCheckeredIconLight as FlagCheckeredIconLightSharpDuotone, FlagCheckeredIconRegular as FlagCheckeredIconRegularSharpDuotone, FlagCheckeredIconSolid as FlagCheckeredIconSolidSharpDuotone, FlagCheckeredIconThin as FlagCheckeredIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlagCheckeredIconLightClassic,
    "regular": FlagCheckeredIconRegularClassic,
    "solid": FlagCheckeredIconSolidClassic,
    "thin": FlagCheckeredIconThinClassic,
  },
  "duotone": {
    "default": FlagCheckeredIconDefaultDuotone,
    "light": FlagCheckeredIconLightDuotone,
    "regular": FlagCheckeredIconRegularDuotone,
    "thin": FlagCheckeredIconThinDuotone,
  },
  "sharp": {
    "light": FlagCheckeredIconLightSharp,
    "regular": FlagCheckeredIconRegularSharp,
    "solid": FlagCheckeredIconSolidSharp,
    "thin": FlagCheckeredIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlagCheckeredIconLightSharpDuotone,
    "regular": FlagCheckeredIconRegularSharpDuotone,
    "solid": FlagCheckeredIconSolidSharpDuotone,
    "thin": FlagCheckeredIconThinSharpDuotone,
  },
};

export const FlagCheckeredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
