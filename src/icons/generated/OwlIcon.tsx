import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OwlIconLight as OwlIconLightClassic, OwlIconRegular as OwlIconRegularClassic, OwlIconSolid as OwlIconSolidClassic, OwlIconThin as OwlIconThinClassic } from "../static/classic/o.js";
import { OwlIconDefault as OwlIconDefaultDuotone, OwlIconLight as OwlIconLightDuotone, OwlIconRegular as OwlIconRegularDuotone, OwlIconThin as OwlIconThinDuotone } from "../static/duotone/o.js";
import { OwlIconLight as OwlIconLightSharp, OwlIconRegular as OwlIconRegularSharp, OwlIconSolid as OwlIconSolidSharp, OwlIconThin as OwlIconThinSharp } from "../static/sharp/o.js";
import { OwlIconLight as OwlIconLightSharpDuotone, OwlIconRegular as OwlIconRegularSharpDuotone, OwlIconSolid as OwlIconSolidSharpDuotone, OwlIconThin as OwlIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OwlIconLightClassic,
    "regular": OwlIconRegularClassic,
    "solid": OwlIconSolidClassic,
    "thin": OwlIconThinClassic,
  },
  "duotone": {
    "default": OwlIconDefaultDuotone,
    "light": OwlIconLightDuotone,
    "regular": OwlIconRegularDuotone,
    "thin": OwlIconThinDuotone,
  },
  "sharp": {
    "light": OwlIconLightSharp,
    "regular": OwlIconRegularSharp,
    "solid": OwlIconSolidSharp,
    "thin": OwlIconThinSharp,
  },
  "sharp-duotone": {
    "light": OwlIconLightSharpDuotone,
    "regular": OwlIconRegularSharpDuotone,
    "solid": OwlIconSolidSharpDuotone,
    "thin": OwlIconThinSharpDuotone,
  },
};

export const OwlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
