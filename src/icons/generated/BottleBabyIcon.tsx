import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BottleBabyIconLight as BottleBabyIconLightClassic, BottleBabyIconRegular as BottleBabyIconRegularClassic, BottleBabyIconSolid as BottleBabyIconSolidClassic, BottleBabyIconThin as BottleBabyIconThinClassic } from "../static/classic/b.js";
import { BottleBabyIconDefault as BottleBabyIconDefaultDuotone, BottleBabyIconLight as BottleBabyIconLightDuotone, BottleBabyIconRegular as BottleBabyIconRegularDuotone, BottleBabyIconThin as BottleBabyIconThinDuotone } from "../static/duotone/b.js";
import { BottleBabyIconLight as BottleBabyIconLightSharp, BottleBabyIconRegular as BottleBabyIconRegularSharp, BottleBabyIconSolid as BottleBabyIconSolidSharp, BottleBabyIconThin as BottleBabyIconThinSharp } from "../static/sharp/b.js";
import { BottleBabyIconLight as BottleBabyIconLightSharpDuotone, BottleBabyIconRegular as BottleBabyIconRegularSharpDuotone, BottleBabyIconSolid as BottleBabyIconSolidSharpDuotone, BottleBabyIconThin as BottleBabyIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BottleBabyIconLightClassic,
    "regular": BottleBabyIconRegularClassic,
    "solid": BottleBabyIconSolidClassic,
    "thin": BottleBabyIconThinClassic,
  },
  "duotone": {
    "default": BottleBabyIconDefaultDuotone,
    "light": BottleBabyIconLightDuotone,
    "regular": BottleBabyIconRegularDuotone,
    "thin": BottleBabyIconThinDuotone,
  },
  "sharp": {
    "light": BottleBabyIconLightSharp,
    "regular": BottleBabyIconRegularSharp,
    "solid": BottleBabyIconSolidSharp,
    "thin": BottleBabyIconThinSharp,
  },
  "sharp-duotone": {
    "light": BottleBabyIconLightSharpDuotone,
    "regular": BottleBabyIconRegularSharpDuotone,
    "solid": BottleBabyIconSolidSharpDuotone,
    "thin": BottleBabyIconThinSharpDuotone,
  },
};

export const BottleBabyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
