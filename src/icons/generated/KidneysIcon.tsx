import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KidneysIconLight as KidneysIconLightClassic, KidneysIconRegular as KidneysIconRegularClassic, KidneysIconSolid as KidneysIconSolidClassic, KidneysIconThin as KidneysIconThinClassic } from "../static/classic/k.js";
import { KidneysIconDefault as KidneysIconDefaultDuotone, KidneysIconLight as KidneysIconLightDuotone, KidneysIconRegular as KidneysIconRegularDuotone, KidneysIconThin as KidneysIconThinDuotone } from "../static/duotone/k.js";
import { KidneysIconLight as KidneysIconLightSharp, KidneysIconRegular as KidneysIconRegularSharp, KidneysIconSolid as KidneysIconSolidSharp, KidneysIconThin as KidneysIconThinSharp } from "../static/sharp/k.js";
import { KidneysIconLight as KidneysIconLightSharpDuotone, KidneysIconRegular as KidneysIconRegularSharpDuotone, KidneysIconSolid as KidneysIconSolidSharpDuotone, KidneysIconThin as KidneysIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KidneysIconLightClassic,
    "regular": KidneysIconRegularClassic,
    "solid": KidneysIconSolidClassic,
    "thin": KidneysIconThinClassic,
  },
  "duotone": {
    "default": KidneysIconDefaultDuotone,
    "light": KidneysIconLightDuotone,
    "regular": KidneysIconRegularDuotone,
    "thin": KidneysIconThinDuotone,
  },
  "sharp": {
    "light": KidneysIconLightSharp,
    "regular": KidneysIconRegularSharp,
    "solid": KidneysIconSolidSharp,
    "thin": KidneysIconThinSharp,
  },
  "sharp-duotone": {
    "light": KidneysIconLightSharpDuotone,
    "regular": KidneysIconRegularSharpDuotone,
    "solid": KidneysIconSolidSharpDuotone,
    "thin": KidneysIconThinSharpDuotone,
  },
};

export const KidneysIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
