import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ButterIconLight as ButterIconLightClassic, ButterIconRegular as ButterIconRegularClassic, ButterIconSolid as ButterIconSolidClassic, ButterIconThin as ButterIconThinClassic } from "../static/classic/b.js";
import { ButterIconDefault as ButterIconDefaultDuotone, ButterIconLight as ButterIconLightDuotone, ButterIconRegular as ButterIconRegularDuotone, ButterIconThin as ButterIconThinDuotone } from "../static/duotone/b.js";
import { ButterIconLight as ButterIconLightSharp, ButterIconRegular as ButterIconRegularSharp, ButterIconSolid as ButterIconSolidSharp, ButterIconThin as ButterIconThinSharp } from "../static/sharp/b.js";
import { ButterIconLight as ButterIconLightSharpDuotone, ButterIconRegular as ButterIconRegularSharpDuotone, ButterIconSolid as ButterIconSolidSharpDuotone, ButterIconThin as ButterIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ButterIconLightClassic,
    "regular": ButterIconRegularClassic,
    "solid": ButterIconSolidClassic,
    "thin": ButterIconThinClassic,
  },
  "duotone": {
    "default": ButterIconDefaultDuotone,
    "light": ButterIconLightDuotone,
    "regular": ButterIconRegularDuotone,
    "thin": ButterIconThinDuotone,
  },
  "sharp": {
    "light": ButterIconLightSharp,
    "regular": ButterIconRegularSharp,
    "solid": ButterIconSolidSharp,
    "thin": ButterIconThinSharp,
  },
  "sharp-duotone": {
    "light": ButterIconLightSharpDuotone,
    "regular": ButterIconRegularSharpDuotone,
    "solid": ButterIconSolidSharpDuotone,
    "thin": ButterIconThinSharpDuotone,
  },
};

export const ButterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
