import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlatbreadStuffedIconLight as FlatbreadStuffedIconLightClassic, FlatbreadStuffedIconRegular as FlatbreadStuffedIconRegularClassic, FlatbreadStuffedIconSolid as FlatbreadStuffedIconSolidClassic, FlatbreadStuffedIconThin as FlatbreadStuffedIconThinClassic } from "../static/classic/f.js";
import { FlatbreadStuffedIconDefault as FlatbreadStuffedIconDefaultDuotone, FlatbreadStuffedIconLight as FlatbreadStuffedIconLightDuotone, FlatbreadStuffedIconRegular as FlatbreadStuffedIconRegularDuotone, FlatbreadStuffedIconThin as FlatbreadStuffedIconThinDuotone } from "../static/duotone/f.js";
import { FlatbreadStuffedIconLight as FlatbreadStuffedIconLightSharp, FlatbreadStuffedIconRegular as FlatbreadStuffedIconRegularSharp, FlatbreadStuffedIconSolid as FlatbreadStuffedIconSolidSharp, FlatbreadStuffedIconThin as FlatbreadStuffedIconThinSharp } from "../static/sharp/f.js";
import { FlatbreadStuffedIconLight as FlatbreadStuffedIconLightSharpDuotone, FlatbreadStuffedIconRegular as FlatbreadStuffedIconRegularSharpDuotone, FlatbreadStuffedIconSolid as FlatbreadStuffedIconSolidSharpDuotone, FlatbreadStuffedIconThin as FlatbreadStuffedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlatbreadStuffedIconLightClassic,
    "regular": FlatbreadStuffedIconRegularClassic,
    "solid": FlatbreadStuffedIconSolidClassic,
    "thin": FlatbreadStuffedIconThinClassic,
  },
  "duotone": {
    "default": FlatbreadStuffedIconDefaultDuotone,
    "light": FlatbreadStuffedIconLightDuotone,
    "regular": FlatbreadStuffedIconRegularDuotone,
    "thin": FlatbreadStuffedIconThinDuotone,
  },
  "sharp": {
    "light": FlatbreadStuffedIconLightSharp,
    "regular": FlatbreadStuffedIconRegularSharp,
    "solid": FlatbreadStuffedIconSolidSharp,
    "thin": FlatbreadStuffedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlatbreadStuffedIconLightSharpDuotone,
    "regular": FlatbreadStuffedIconRegularSharpDuotone,
    "solid": FlatbreadStuffedIconSolidSharpDuotone,
    "thin": FlatbreadStuffedIconThinSharpDuotone,
  },
};

export const FlatbreadStuffedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
