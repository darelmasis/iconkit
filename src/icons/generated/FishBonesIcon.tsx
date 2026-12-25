import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FishBonesIconLight as FishBonesIconLightClassic, FishBonesIconRegular as FishBonesIconRegularClassic, FishBonesIconSolid as FishBonesIconSolidClassic, FishBonesIconThin as FishBonesIconThinClassic } from "../static/classic/f.js";
import { FishBonesIconDefault as FishBonesIconDefaultDuotone, FishBonesIconLight as FishBonesIconLightDuotone, FishBonesIconRegular as FishBonesIconRegularDuotone, FishBonesIconThin as FishBonesIconThinDuotone } from "../static/duotone/f.js";
import { FishBonesIconLight as FishBonesIconLightSharp, FishBonesIconRegular as FishBonesIconRegularSharp, FishBonesIconSolid as FishBonesIconSolidSharp, FishBonesIconThin as FishBonesIconThinSharp } from "../static/sharp/f.js";
import { FishBonesIconLight as FishBonesIconLightSharpDuotone, FishBonesIconRegular as FishBonesIconRegularSharpDuotone, FishBonesIconSolid as FishBonesIconSolidSharpDuotone, FishBonesIconThin as FishBonesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FishBonesIconLightClassic,
    "regular": FishBonesIconRegularClassic,
    "solid": FishBonesIconSolidClassic,
    "thin": FishBonesIconThinClassic,
  },
  "duotone": {
    "default": FishBonesIconDefaultDuotone,
    "light": FishBonesIconLightDuotone,
    "regular": FishBonesIconRegularDuotone,
    "thin": FishBonesIconThinDuotone,
  },
  "sharp": {
    "light": FishBonesIconLightSharp,
    "regular": FishBonesIconRegularSharp,
    "solid": FishBonesIconSolidSharp,
    "thin": FishBonesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FishBonesIconLightSharpDuotone,
    "regular": FishBonesIconRegularSharpDuotone,
    "solid": FishBonesIconSolidSharpDuotone,
    "thin": FishBonesIconThinSharpDuotone,
  },
};

export const FishBonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
