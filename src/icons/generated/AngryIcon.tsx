import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngryIconLight as AngryIconLightClassic, AngryIconRegular as AngryIconRegularClassic, AngryIconSolid as AngryIconSolidClassic, AngryIconThin as AngryIconThinClassic } from "../static/classic/a.js";
import { AngryIconDefault as AngryIconDefaultDuotone, AngryIconLight as AngryIconLightDuotone, AngryIconRegular as AngryIconRegularDuotone, AngryIconThin as AngryIconThinDuotone } from "../static/duotone/a.js";
import { AngryIconLight as AngryIconLightSharp, AngryIconRegular as AngryIconRegularSharp, AngryIconSolid as AngryIconSolidSharp, AngryIconThin as AngryIconThinSharp } from "../static/sharp/a.js";
import { AngryIconLight as AngryIconLightSharpDuotone, AngryIconRegular as AngryIconRegularSharpDuotone, AngryIconSolid as AngryIconSolidSharpDuotone, AngryIconThin as AngryIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AngryIconLightClassic,
    "regular": AngryIconRegularClassic,
    "solid": AngryIconSolidClassic,
    "thin": AngryIconThinClassic,
  },
  "duotone": {
    "default": AngryIconDefaultDuotone,
    "light": AngryIconLightDuotone,
    "regular": AngryIconRegularDuotone,
    "thin": AngryIconThinDuotone,
  },
  "sharp": {
    "light": AngryIconLightSharp,
    "regular": AngryIconRegularSharp,
    "solid": AngryIconSolidSharp,
    "thin": AngryIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngryIconLightSharpDuotone,
    "regular": AngryIconRegularSharpDuotone,
    "solid": AngryIconSolidSharpDuotone,
    "thin": AngryIconThinSharpDuotone,
  },
};

export const AngryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
