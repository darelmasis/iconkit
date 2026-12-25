import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FishFinsIconLight as FishFinsIconLightClassic, FishFinsIconRegular as FishFinsIconRegularClassic, FishFinsIconSolid as FishFinsIconSolidClassic, FishFinsIconThin as FishFinsIconThinClassic } from "../static/classic/f.js";
import { FishFinsIconDefault as FishFinsIconDefaultDuotone, FishFinsIconLight as FishFinsIconLightDuotone, FishFinsIconRegular as FishFinsIconRegularDuotone, FishFinsIconThin as FishFinsIconThinDuotone } from "../static/duotone/f.js";
import { FishFinsIconLight as FishFinsIconLightSharp, FishFinsIconRegular as FishFinsIconRegularSharp, FishFinsIconSolid as FishFinsIconSolidSharp, FishFinsIconThin as FishFinsIconThinSharp } from "../static/sharp/f.js";
import { FishFinsIconLight as FishFinsIconLightSharpDuotone, FishFinsIconRegular as FishFinsIconRegularSharpDuotone, FishFinsIconSolid as FishFinsIconSolidSharpDuotone, FishFinsIconThin as FishFinsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FishFinsIconLightClassic,
    "regular": FishFinsIconRegularClassic,
    "solid": FishFinsIconSolidClassic,
    "thin": FishFinsIconThinClassic,
  },
  "duotone": {
    "default": FishFinsIconDefaultDuotone,
    "light": FishFinsIconLightDuotone,
    "regular": FishFinsIconRegularDuotone,
    "thin": FishFinsIconThinDuotone,
  },
  "sharp": {
    "light": FishFinsIconLightSharp,
    "regular": FishFinsIconRegularSharp,
    "solid": FishFinsIconSolidSharp,
    "thin": FishFinsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FishFinsIconLightSharpDuotone,
    "regular": FishFinsIconRegularSharpDuotone,
    "solid": FishFinsIconSolidSharpDuotone,
    "thin": FishFinsIconThinSharpDuotone,
  },
};

export const FishFinsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
