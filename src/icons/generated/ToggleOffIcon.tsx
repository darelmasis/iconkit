import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToggleOffIconLight as ToggleOffIconLightClassic, ToggleOffIconRegular as ToggleOffIconRegularClassic, ToggleOffIconSolid as ToggleOffIconSolidClassic, ToggleOffIconThin as ToggleOffIconThinClassic } from "../static/classic/t.js";
import { ToggleOffIconDefault as ToggleOffIconDefaultDuotone, ToggleOffIconLight as ToggleOffIconLightDuotone, ToggleOffIconRegular as ToggleOffIconRegularDuotone, ToggleOffIconThin as ToggleOffIconThinDuotone } from "../static/duotone/t.js";
import { ToggleOffIconLight as ToggleOffIconLightSharp, ToggleOffIconRegular as ToggleOffIconRegularSharp, ToggleOffIconSolid as ToggleOffIconSolidSharp, ToggleOffIconThin as ToggleOffIconThinSharp } from "../static/sharp/t.js";
import { ToggleOffIconLight as ToggleOffIconLightSharpDuotone, ToggleOffIconRegular as ToggleOffIconRegularSharpDuotone, ToggleOffIconSolid as ToggleOffIconSolidSharpDuotone, ToggleOffIconThin as ToggleOffIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToggleOffIconLightClassic,
    "regular": ToggleOffIconRegularClassic,
    "solid": ToggleOffIconSolidClassic,
    "thin": ToggleOffIconThinClassic,
  },
  "duotone": {
    "default": ToggleOffIconDefaultDuotone,
    "light": ToggleOffIconLightDuotone,
    "regular": ToggleOffIconRegularDuotone,
    "thin": ToggleOffIconThinDuotone,
  },
  "sharp": {
    "light": ToggleOffIconLightSharp,
    "regular": ToggleOffIconRegularSharp,
    "solid": ToggleOffIconSolidSharp,
    "thin": ToggleOffIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToggleOffIconLightSharpDuotone,
    "regular": ToggleOffIconRegularSharpDuotone,
    "solid": ToggleOffIconSolidSharpDuotone,
    "thin": ToggleOffIconThinSharpDuotone,
  },
};

export const ToggleOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
