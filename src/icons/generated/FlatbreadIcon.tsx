import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlatbreadIconLight as FlatbreadIconLightClassic, FlatbreadIconRegular as FlatbreadIconRegularClassic, FlatbreadIconSolid as FlatbreadIconSolidClassic, FlatbreadIconThin as FlatbreadIconThinClassic } from "../static/classic/f.js";
import { FlatbreadIconDefault as FlatbreadIconDefaultDuotone, FlatbreadIconLight as FlatbreadIconLightDuotone, FlatbreadIconRegular as FlatbreadIconRegularDuotone, FlatbreadIconThin as FlatbreadIconThinDuotone } from "../static/duotone/f.js";
import { FlatbreadIconLight as FlatbreadIconLightSharp, FlatbreadIconRegular as FlatbreadIconRegularSharp, FlatbreadIconSolid as FlatbreadIconSolidSharp, FlatbreadIconThin as FlatbreadIconThinSharp } from "../static/sharp/f.js";
import { FlatbreadIconLight as FlatbreadIconLightSharpDuotone, FlatbreadIconRegular as FlatbreadIconRegularSharpDuotone, FlatbreadIconSolid as FlatbreadIconSolidSharpDuotone, FlatbreadIconThin as FlatbreadIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlatbreadIconLightClassic,
    "regular": FlatbreadIconRegularClassic,
    "solid": FlatbreadIconSolidClassic,
    "thin": FlatbreadIconThinClassic,
  },
  "duotone": {
    "default": FlatbreadIconDefaultDuotone,
    "light": FlatbreadIconLightDuotone,
    "regular": FlatbreadIconRegularDuotone,
    "thin": FlatbreadIconThinDuotone,
  },
  "sharp": {
    "light": FlatbreadIconLightSharp,
    "regular": FlatbreadIconRegularSharp,
    "solid": FlatbreadIconSolidSharp,
    "thin": FlatbreadIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlatbreadIconLightSharpDuotone,
    "regular": FlatbreadIconRegularSharpDuotone,
    "solid": FlatbreadIconSolidSharpDuotone,
    "thin": FlatbreadIconThinSharpDuotone,
  },
};

export const FlatbreadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
